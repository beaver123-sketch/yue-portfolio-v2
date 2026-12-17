"use client";
import { VisitHistory } from "./visit-history";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {EditorAccess} from "./editor-access";
import { hasDemo } from "@/lib/prototypes";
import { Images, X, ImagePlus, Check } from "lucide-react";
import { mediaLink, type MediaIndex } from "@/lib/portfolio-media";

const Index = createContext<MediaIndex|null>(null);

export function ImageDirectory({children}:{children:ReactNode}) {
  const [index,setIndex]=useState<MediaIndex|null>(null);
  useEffect(()=>{
    let active=true;
    async function load() {
      try {
        const res=await fetch("/api/portfolio-media/index",{cache:"no-store"});
        if(!res.ok) return;
        const result=await res.json() as MediaIndex;
        if(active)setIndex(result);
      } catch { /* The original project images are still available. */ }
    }
    void load();
    function refresh(event:PageTransitionEvent){if(event.persisted)void load();}
    window.addEventListener("pageshow",refresh);
    return ()=>{active=false;window.removeEventListener("pageshow",refresh);};
  },[]);
  return <Index.Provider value={index}>{children}</Index.Provider>;
}
export function IndexCover({id,name,children}:{id:string;name:string;children:ReactNode}) {
  const index=useContext(Index);
  const revision=index?.covers[id];
  return revision?<img className="ys-live-cover" src={mediaLink(id,"cover",revision)} alt={name} loading="lazy"/>:<>{children}</>;
}

const order=["商城","礼物","产品","运营","独立项目","视觉与交互","建筑与空间"];
const productGroups=["商城","礼物","产品"];
export function EditDirectory({category}:{category:string}) {
  const index=useContext(Index);
  const modal=useRef<HTMLDialogElement>(null);
  const [group,setGroup]=useState(category==="产品"?"所有产品":category);
  const [needed,setNeeded]=useState(false);
  const [query,setQuery]=useState("");
  const [missing,setMissing]=useState(false);
  useEffect(()=>{
    if(index?.editable && new URLSearchParams(location.search).get("edit")==="1" && !modal.current?.open) {
      setNeeded(new URLSearchParams(location.search).get("missing")==="1");
      modal.current?.showModal();
    }
  },[index?.editable]);
  function closeDirectory() {
    const url=new URL(location.href);
    if(!url.searchParams.has("edit"))return;
    url.searchParams.delete("edit");url.searchParams.delete("missing");
    history.replaceState(history.state,"",url);
  }
  if(!index?.editable) return <EditorAccess editable={false}/>;
  const matches=index.projects.filter(p=>(group==="全部"||group===p.group||(group==="所有产品"&&productGroups.includes(p.group)))&&p.name.toLowerCase().includes(query.trim().toLowerCase())&&(!missing||p.count<p.total)&&(!needed||(!hasDemo(p.id)&&p.count===0)));
  return <div className="ys-editor"><EditorAccess editable={true}/><VisitHistory/>
    <button type="button" className="yc-photo-toggle" onClick={()=>modal.current?.showModal()}><Images size={17}/>管理配图</button>
    <dialog ref={modal} onClose={closeDirectory} className="ys-edit-dialog" aria-labelledby="ys-edit-title">
      <div className="ys-edit-header"><h2 id="ys-edit-title">管理配图</h2><button type="button" onClick={()=>modal.current?.close()} aria-label="关闭配图管理"><X size={20}/></button></div>
      <p>选择作品，进入详情页上传或替换原图。数字表示已有图片数和全部图位数，空位只在编辑时显示。</p>
      <div className="ys-options">
        <select value={group} onChange={e=>setGroup(e.target.value)} aria-label="配图分类">
          {["全部","所有产品",...order].map(x=><option value={x} key={x}>{x==="全部"?"全部作品":x==="产品"?"其他产品":x}</option>)}
        </select>
        <input aria-label="查找项目" type="search" placeholder="搜索作品名称" value={query} onChange={e=>setQuery(e.target.value)}/>
        <label><input type="checkbox" checked={missing} onChange={e=>setMissing(e.target.checked)}/>只看可补图</label>
        <label><input type="checkbox" checked={needed} onChange={e=>setNeeded(e.target.checked)}/>缺原型和截图</label>
      </div>
      <div className="ys-editor-list">
        {order.map(key=>{
          const list=matches.filter(x=>x.group===key);
          return list.length?<section key={key}><h3>{key==="产品"?"其他产品":key}</h3>{list.map(item=>
            <a key={item.id} href={"/portfolio/"+item.id+"?edit=1"}>{item.count===item.total?<Check size={17}/>:<ImagePlus size={17}/>}<b>{item.name}{hasDemo(item.id)&&<small> · 已嵌入原型</small>}</b><span>{item.count} / {item.total}</span></a>)}</section>:null;
        })}
        {!matches.length&&<p>当前没有符合条件的作品。</p>}
      </div>
    </dialog>
  </div>;
}
