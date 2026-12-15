"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Check, CloudCheck, Expand, ImagePlus, Images, RefreshCw, Trash2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Plate } from "@/lib/creative-cases";
import { artPath, fileMessage, mediaLink, imageTypes, maxPhotoBytes, type ImageState } from "@/lib/portfolio-media";

type Photos = {
  base: string; builtins:Plate[]; photos: ImageState["photos"]; editing: boolean; total: number;
  toggle: () => void; editable: boolean; refresh: () => void; loading: boolean; fault: boolean;
  setRevision: (slot: string, revision?: string) => void;
  open: (url: string, label: string, slot: string) => void;
};
const Gallery = createContext<Photos | null>(null);
const usePhotos = () => useContext(Gallery)!;

export function CasePhotos({ slug, total, children, plates=[] }: { slug: string; total: number; children: ReactNode; plates?:Plate[] }) {
  const base = "/api/portfolio-media/" + slug;
  const [state, setState] = useState<ImageState>({ editable: false, photos: {} });
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fault, setFault] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [preview, setPreview] = useState<{url: string; label: string; slot:string} | null>(null);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const editing = state.editable && active;
  useEffect(() => {
    let live = true;
    setFault(false); setLoading(true);
    fetch(base, {cache: "no-store"}).then(async response => {
      if (!response.ok) throw new Error();
      const data: ImageState = await response.json();
      if (!live) return;
      setState(data);
      setActive(new URLSearchParams(window.location.search).get("edit") === "1");
    }).catch(() => { if (live) setFault(true); })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [base, attempt]);
  useEffect(() => {
    if (!preview) return;
    const target = dialog.current;
    target?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [preview]);
  const setRevision = useCallback((slot: string, revision?: string) => {
    setState(current => {
      const photos = {...current.photos};
      if (revision) photos[slot] = revision;
      else delete photos[slot];
      return { ...current, photos };
    });
  }, []);
  function toggle() {
    const url = new URL(window.location.href);
    if (editing) url.searchParams.delete("edit");
    else url.searchParams.set("edit", "1");
    history.replaceState(history.state, "", url);
    setActive(!editing);
  }
  const slides=plates.filter(p=>p.art || state.photos[p.id]);
  const index=slides.findIndex(p=>p.id===preview?.slot);
  function step(offset:number) {
    if(index<0 || slides.length<2) return;
    const p=slides[(index+slides.length+offset)%slides.length];
    setZoom(false);
    setPreview({label:p.label,slot:p.id,url:state.photos[p.id]?mediaLink(slug,p.id,state.photos[p.id]):artPath(p.art!,true)});
  }
  return <Gallery.Provider value={{base,builtins:plates, photos:state.photos, editing, total, toggle, loading, fault,
    editable:state.editable, refresh:() => setAttempt(x => x + 1), setRevision,
    open:(url, label, slot) => {setZoom(false); setPreview({url,label,slot});}}}>
    {children}
    <dialog className="yc-lightbox" ref={dialog} onKeyDown={e=>{if(!zoom && e.key==="ArrowLeft")step(-1);if(!zoom && e.key==="ArrowRight")step(1);}} onClose={() => setPreview(null)} aria-label={preview?.label || "图片预览"}>
      {preview && <>
        <div className="yc-lightbox-bar">
          <span>{preview.label}</span>
          {index>=0 && slides.length>1 && <div className="ys-paging">
            <button type="button" aria-label="上一张" onClick={()=>step(-1)}><ChevronLeft/></button>
            <b>{index+1} / {slides.length}</b>
            <button type="button" aria-label="下一张" onClick={()=>step(1)}><ChevronRight/></button>
          </div>}
          <button type="button" aria-label={zoom ? "适应窗口" : "查看原尺寸"} onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut/> : <ZoomIn/>}</button>
          <button type="button" aria-label="关闭预览" onClick={() => dialog.current?.close()}><X/></button>
        </div>
        <div className={"yc-lightbox-stage" + (zoom ? " zoomed" : "")} onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
          else setZoom(!zoom);
        }}><img key={preview.url} src={preview.url} alt={preview.label} /></div>
      </>}
    </dialog>
  </Gallery.Provider>;
}

export function PhotoAction({ bottom=false }: {bottom?: boolean}) {
  const { loading, editable, editing, total, photos, toggle, refresh, fault,builtins } = usePhotos();
  if (loading) return null;
  if (fault) return bottom ? null : <button className="yc-photo-toggle" type="button" onClick={refresh}><RefreshCw size={16}/>重新加载配图</button>;
  if (!editable || (bottom && !editing)) return null;
  return <button type="button" className="yc-photo-toggle" aria-pressed={editing} onClick={toggle}>
    {editing ? <Check size={16}/> : <Images size={16}/>}
    {editing ? "完成配图" : builtins.some(p=>p.art)||Object.keys(photos).length ? "管理配图" : "补充截图"} <span>{Object.keys(photos).length+builtins.filter(p=>p.art && !photos[p.id]).length}/{total}</span>
  </button>;
}
export function PhotoHint() {
  const { editing } = usePhotos();
  if (!editing) return null;
  return <p className="yc-photo-hint"><CloudCheck size={19}/><span><b>原图上传后自动保存</b>　点击配图位或拖入图片，单张不超过 20 MB。图片随项目展示，请先遮挡个人信息和内部配置。</span></p>;
}

export function PhotoSlot({ slot, label }: { slot: string; label: string }) {
  const { editing, base, photos, setRevision, open,builtins } = usePhotos();
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);
  const [broken, setBroken] = useState(false);
  const [retry, setRetry] = useState(0);
  const picker = useRef<HTMLInputElement>(null);
  const path = base + "?slot=" + slot;
  const revision = photos[slot];
  const art = builtins.find(p=>p.id===slot)?.art;
  const present = Boolean(revision || art);
  const fallback = art && !revision;
  const url = (fallback ? artPath(art) : revision || "") + (retry ? (fallback?"?":"&")+"reload=" + retry : "");
  const original = fallback ? artPath(art,true) : url;
  async function update(file?: File) {
    if (busy || !editing) return;
    if (!file && (!revision || !window.confirm(art?"移除上传的版本并恢复「"+label+"」的初始图片？":"移除「" + label + "」的图片？移除后无法恢复。"))) return;
    setBusy(true); setSuccess(false); setFeedback(file ? "正在保存原图…" : "正在移除…");
    try {
      if (file) {
        if (!imageTypes.some(type => type === file.type) || !file.size || file.size > maxPhotoBytes) throw new Error(fileMessage);
        const src = URL.createObjectURL(file);
        try {
          const img = new Image();
          img.src = src;
          await img.decode();
        } catch { throw new Error("图片无法打开，请换一张有效的原图。"); }
        finally { URL.revokeObjectURL(src); }
      }
      let next:string|undefined;
      if(file){
        const {upload}=await import("@vercel/blob/client");
        const pathname="portfolio-v1/"+base.split("/").pop()+"/"+slot;
        const blob=await upload(pathname,file,{access:"public",contentType:file.type,handleUploadUrl:path});
        next=blob.url+"?v="+Date.now();
      }else{
        const response=await fetch(path,{method:"DELETE"});
        if(!response.ok||!(await response.json()).removed)throw Error("移除失败，请确认已登录。");
      }
      setRevision(slot,next); setBroken(false); setSuccess(true);
      setFeedback(file ? "原图已保存" : art ? "已恢复初始图片" : "配图已移除");
    } catch (error) {
      setFeedback(error instanceof TypeError ? "网络连接失败，请重新上传。" : (error instanceof Error ? error.message : "未能保存，请重试。"));
    } finally { setBusy(false); }
  }
  if (!editing && !present && !busy) return null;
  return <figure className={"yc-photo" + (over ? " hovered" : "") + (slot === "cover" ? " yc-cover" : "")}
    onDragOver={event => {if (editing) {event.preventDefault(); setOver(true);}}}
    onDragLeave={() => setOver(false)}
    onDrop={event => {event.preventDefault(); setOver(false); const file=event.dataTransfer.files[0]; if (file && editing) void update(file);}}>
    {present && (broken
      ? <button className="yc-photo-toggle" type="button" onClick={()=>{setBroken(false);setRetry(x=>x+1);}}>图片加载失败，重新加载</button>
      : <button className="yc-photo-view" aria-label={"放大查看" + label} type="button" onClick={() => open(original,label,slot)}>
          <img src={url} alt={label} srcSet={fallback && art && /^(tower-|homes-|visitor-|garden-|courtyard-|city-|time-desktop)/.test(art) ? url+" 920w, "+original+" 2800w":undefined} sizes="(max-width: 920px) 92vw, 1100px" onError={() => setBroken(true)} loading={slot === "cover" ? "eager" : "lazy"}/>
          <span><Expand size={18}/></span>
        </button>)}
    {editing && <input type="file" accept={imageTypes.join(",")} hidden ref={picker} aria-label={"上传" + label} disabled={busy}
      onChange={event => {const file=event.target.files?.[0]; event.target.value=""; if (file) void update(file);}}/>}
    {!present && editing && <button type="button" className="yc-drop" disabled={busy} onClick={() => picker.current?.click()}>
      <ImagePlus size={24} strokeWidth={1.6}/><b>{label}</b><span>点击上传或拖入原图</span>
    </button>}
    {present && <figcaption><span>{label}</span>{editing && <div>
      <button type="button" disabled={busy} onClick={() => picker.current?.click()}><RefreshCw size={15}/>替换</button>
      {revision && <button type="button" disabled={busy} onClick={() => void update()}>{art ? <RefreshCw size={15}/> : <Trash2 size={15}/>}{art?"恢复初始图":"移除"}</button>}
    </div>}</figcaption>}
    {(editing || busy || !success) && feedback && <p className={success || busy ? "yc-saved" : "yc-failed"} role="status">{feedback}</p>}
  </figure>;
}
