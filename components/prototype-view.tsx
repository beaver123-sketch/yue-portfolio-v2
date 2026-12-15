"use client";
import { useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2, RotateCcw, Scaling, AppWindow } from "lucide-react";
import type { Demo } from "@/lib/prototypes";

// Each prototype gets an opaque origin and a fresh, memory-only store.
const prelude=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob:; media-src data: blob:; font-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'; connect-src 'none'">
<script>
(function(){
  for(const key of ['localStorage','sessionStorage']){
    const map=new Map();
    Object.defineProperty(window,key,{value:{
      getItem:k=>map.get(String(k))??null, setItem:(k,v)=>map.set(String(k),String(v)),
      removeItem:k=>map.delete(String(k)),clear:()=>map.clear(),get length(){return map.size},
      key:i=>Array.from(map.keys())[i]??null
    }});
  }
  document.addEventListener('click',function(event){
    const a=event.target.closest('a[href]');
    if(!a)return;
    const dest=a.getAttribute('href');
    event.preventDefault();
    if(dest.startsWith('#') && dest.length>1) document.getElementById(dest.slice(1))?.scrollIntoView({behavior:'smooth'});
  },true);
})();
</script>`;

function Display({demo,native}:{demo:Demo;native:boolean}) {
  const frame=useRef<HTMLDivElement>(null);
  const [size,setSize]=useState([0,0]);
  const [source,setSource]=useState("");
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const node=frame.current!;
    const resize=new ResizeObserver(([e])=>setSize([Math.round(e.contentRect.width),Math.round(e.contentRect.height)]));
    resize.observe(node);
    const controller=new AbortController();
    const observer=new IntersectionObserver(([e])=>{
      if(!e.isIntersecting)return;
      observer.disconnect();
      fetch("/demos/"+demo.file+".json",{signal:controller.signal})
        .then(res=>{if(!res.ok)throw new Error();return res.json() as Promise<string>})
        .then(html=>{if(!controller.signal.aborted)setSource(html.replace(/<head\b[^>]*>/i,tag=>tag+prelude))})
        .catch(()=>{if(!controller.signal.aborted)setFailed(true)});
    },{rootMargin:"450px"});
    observer.observe(node);
    return ()=>{resize.disconnect();observer.disconnect();controller.abort()};
  },[demo.file]);
  const mobile=!!demo.width&&demo.width<500;
  const [w,h]=size;
  const width=mobile?demo.width!:Math.max(w,demo.width||0);
  const ratio=native||!width?1:Math.min(1,w/width);
  const height=Math.ceil(h/(ratio||1));
  return <div className={"demo-frame"+(mobile?" phone":"")} ref={frame}>
    {failed?<p role="alert">未能载入原型，请点击上方重新载入。</p>:
      (!source||!w||!h)?<p>正在载入原型…</p>:
      <div style={{width:Math.floor(width*ratio),height:h,marginInline:"auto",overflow:"hidden"}}>
        <iframe title={demo.label} srcDoc={source} sandbox="allow-scripts" referrerPolicy="no-referrer"
          style={{width,height,transform:"scale("+ratio+")",transformOrigin:"left top",border:0,display:"block",background:"white"}}/>
      </div>}
  </div>;
}

export function PrototypeView({items}:{items?:Demo[]}) {
  const [current,setCurrent]=useState(0);
  const [revision,setRevision]=useState(0);
  const [native,setNative]=useState(false);
  const [wide,setWide]=useState(false);
  const section=useRef<HTMLElement>(null);
  const expand=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!wide)return;
    const before=document.body.style.overflow;
    document.body.style.overflow="hidden";
    const inactive:HTMLElement[]=[];
    for(let node:HTMLElement|null=section.current;node?.parentElement&&node!==document.body;node=node.parentElement){
      for(const child of node.parentElement.children){
        if(child!==node&&child instanceof HTMLElement && !child.inert){child.inert=true;inactive.push(child)}
      }
    }
    function exit(e:KeyboardEvent){if(e.key==="Escape")setWide(false)}
    window.addEventListener("keydown",exit);
    expand.current?.focus({preventScroll:true});
    return ()=>{inactive.forEach(n=>n.inert=false);document.body.style.overflow=before;window.removeEventListener("keydown",exit)};
  },[wide]);
  const demo=items?.[current];
  if(!demo||!items)return null;
  return <section ref={section} aria-label="交互原型" role={wide?"dialog":undefined} aria-modal={wide||undefined} id="prototype" className={"demo-box"+(wide?" expanded":"")}>
    <div className="demo-top">
      <h2><AppWindow size={20}/>交互原型</h2>
      <div>
        <button onClick={()=>setRevision(n=>n+1)} title="重新载入" aria-label="重新载入"><RotateCcw size={16}/><span>重置</span></button>
        {demo.width&&<button onClick={()=>setNative(!native)} aria-pressed={native}><Scaling size={16}/>{native?"适应宽度":"原尺寸"}</button>}
        <button ref={expand} onClick={()=>setWide(!wide)}>{wide?<Minimize2 size={16}/>:<Maximize2 size={16}/>}{wide?"收起":"放大"}</button>
      </div>
    </div>
    {items.length>1&&<div className="demo-select" role="group" aria-label="切换原型">
      {items.map((item,i)=><button key={item.file} aria-pressed={current===i} onClick={()=>{setCurrent(i);setNative(false)}}>{item.label}</button>)}
    </div>}
    <p className="demo-info">{items.length===1&&<b>{demo.label}　</b>}{demo.help}</p>
    <Display key={demo.file+"-"+revision} native={native} demo={demo}/>
    <p className="demo-caption">交互演示仅在本页运行，切换或重置会清空操作记录。外部服务和真实交易已关闭。</p>
  </section>
}
