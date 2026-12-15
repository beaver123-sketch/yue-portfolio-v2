"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Maximize2, Minimize2 } from "lucide-react";

export function BeaverPreview(){
  const [expanded,setExpanded]=useState(false);
  const box=useRef<HTMLElement>(null);
  const frame=useRef<HTMLIFrameElement>(null);
  const [url,setUrl]=useState("/beaver/competitors");
  useEffect(()=>{
    const onPage=(e:MessageEvent)=>{
      if(e.origin===location.origin && e.source===frame.current?.contentWindow && typeof e.data?.beaverPath==="string" && /^\/beaver(\/[a-z-]+)?$/.test(e.data.beaverPath))
        setUrl(e.data.beaverPath);
    };
    addEventListener("message",onPage);
    return ()=>removeEventListener("message",onPage);
  },[]);
  useEffect(()=>{
    if(!expanded)return;
    const previous=document.body.style.overflow;
    document.body.style.overflow="hidden";
    const inert:Element[]=[];
    for(let root:Element|null=box.current;root?.parentElement&&root!==document.body;root=root.parentElement){
      for(const other of root.parentElement.children){
        if(other!==root&&!other.hasAttribute("inert")){other.setAttribute("inert","");inert.push(other);}
      }
    }
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape")setExpanded(false)};
    const child=frame.current?.contentWindow;
    window.addEventListener("keydown",escape);
    child?.addEventListener("keydown",escape);
    return ()=>{inert.forEach(node=>node.removeAttribute("inert"));document.body.style.overflow=previous;window.removeEventListener("keydown",escape);child?.removeEventListener("keydown",escape);};
  },[expanded]);
  return <section ref={box} className={"beaver-preview"+(expanded?" is-open":"")} role={expanded?"dialog":undefined} aria-modal={expanded||undefined} aria-label="Beaver 研究网站">
    <div className="beaver-toolbar">
      <strong>研究网站预览</strong>
      <div>
        <a href={url} target="_blank" rel="noreferrer">新窗口打开<ArrowUpRight size={16}/></a>
        <button type="button" aria-label={expanded?"收起网站":"放大网站"} onClick={()=>setExpanded(v=>!v)}>
          {expanded?<Minimize2 size={16}/>:<Maximize2 size={16}/>}{expanded?"收起":"放大"}
        </button>
      </div>
    </div>
    <iframe ref={frame} title="Beaver 具身智能机器人研究网站" src="/beaver/competitors" loading="lazy"/>
  </section>;
}
