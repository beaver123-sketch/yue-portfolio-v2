"use client";

import { useEffect, useState } from "react";
import { LockKeyhole } from "lucide-react";
import { usePathname } from "next/navigation";
import { entryArea } from "@/lib/visit-areas";
import styles from "./visit-marker.module.css";

const consentKey="yue:statistics";
const sessionKey="yue:session-v2";
const gap=30*60_000;
const retention=30*86_400_000;
type Choice="yes"|"no"|"ask";
type State={id:string; last:number; returning:boolean; sent:boolean; detailed:boolean; works:string[]};
function privacySignal() {
  return navigator.doNotTrack==="1" || (navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl;
}
function preference():Choice {
  if (privacySignal()) return "no";
  try {
    const saved=localStorage.getItem(consentKey);
    return saved==="yes" || saved==="no" ? saved : "ask";
  } catch { return "no"; }
}
function readSession():State|undefined {
  try {return JSON.parse(localStorage.getItem(sessionKey) ?? "null") ?? undefined;} catch {return;}
}
async function record(path:string,details:boolean) {
  const area=entryArea(path);
  if (!area || document.visibilityState!=="visible") return;
  const now=Date.now();
  const prev=readSession();
  const age=now-(prev?.last ?? 0);
  const state:State=prev && age>=0 && age<gap ? prev : {
    id:crypto.randomUUID(),last:now,returning:!!prev?.detailed && age>=gap && age<retention,
    sent:false,detailed:false,works:[],
  };
  state.last=now;
  const slug=area==="beaver" ? "beaver" : path.match(/^\/(?:portfolio|tools)\/([a-z0-9-]+)$/)?.[1];
  const work=details && slug && !state.works.includes(slug) ? slug : "";
  const send=!state.sent || (details && !state.detailed) || !!work;
  if (work) state.works.push(work);
  const wasSent=state.sent, wasDetailed=state.detailed;
  state.sent=true;
  state.detailed ||= details;
  try {localStorage.setItem(sessionKey,JSON.stringify(state));} catch {
    if (document.referrer.startsWith(location.origin+"/")) return;
  }
  if (!send) return;
  const headers:Record<string,string>={"X-Visit-Area":area,"X-Visit-Session":state.id};
  if (details) {
    headers["X-Visit-Consent"]="yes";
    if (work) headers["X-Visit-Work"]=work;
    if (state.returning) headers["X-Visit-Return"]="yes";
  }
  try {
    const response=await fetch("/api/visits",{method:"POST",headers,keepalive:true,referrerPolicy:"no-referrer"});
    if (!response.ok) throw Error();
  } catch {
    const latest=readSession();
    if (latest?.id!==state.id || latest.last!==now) return;
    latest.sent=wasSent;
    latest.detailed=wasDetailed;
    latest.works=latest.works.filter(id=>id!==work);
    try {localStorage.setItem(sessionKey,JSON.stringify(latest));} catch {}
  }
}

export function VisitLinks() {
  return <span className={styles.links}>
    <button type="button" className={styles.link} onClick={()=>window.dispatchEvent(new Event("yue:privacy"))}>访问统计设置</button>
    <a className={styles.manage} href="/portfolio?edit=visits">
      <LockKeyhole size={13} strokeWidth={1.6} aria-hidden="true"/>访问管理
    </a>
  </span>;
}

export function VisitMarker() {
  const path=usePathname();
  const [open,setOpen]=useState(false);
  const [limited,setLimited]=useState(false);
  useEffect(()=>{
    if (!entryArea(path) || window.top!==window || new URLSearchParams(location.search).has("edit")) return;
    let timer:number;
    function settings() {
      setLimited(!!privacySignal());
      setOpen(true);
    }
    function visible() {
      clearTimeout(timer);
      if (document.visibilityState!=="visible") return;
      timer=window.setTimeout(()=>{
        if (document.querySelector(".ys-editor")) return;
        const choice=preference();
        if (choice==="ask") settings();
        void record(path,choice==="yes");
      },750);
    }
    function sync(e:StorageEvent) {if (e.key===consentKey) setOpen(false);}
    visible();
    window.addEventListener("storage",sync);
    window.addEventListener("yue:privacy",settings);
    document.addEventListener("visibilitychange",visible);
    return ()=>{
      clearTimeout(timer);
      window.removeEventListener("storage",sync);
      window.removeEventListener("yue:privacy",settings);
      document.removeEventListener("visibilitychange",visible);
    };
  },[path]);
  function choose(choice:"yes"|"no") {
    try {
      localStorage.setItem(consentKey,choice);
      if (choice==="no") {
        const active=readSession();
        if (active) localStorage.setItem(sessionKey,JSON.stringify({...active,works:[],returning:false,detailed:false}));
      }
    } catch {}
    if (choice==="yes" && !privacySignal()) void record(path,true);
    setOpen(false);
  }
  if (!open) return null;
  return <aside className={styles.notice} aria-label="访问统计设置">
    {limited ? <p>已遵循浏览器的隐私设置，仅统计访问时间和入口。</p> :
      <p>本站统计访问时间和入口。是否允许站主额外记录完整 IP、大致城市、设备类型、浏览的作品及回访情况？记录保留 30 天，可在页脚更改选择。</p>}
    <div>
      <button type="button" onClick={()=>choose("no")}>{limited?"知道了":"仅基础统计"}</button>
      {!limited && <button type="button" onClick={()=>choose("yes")}>允许详细统计</button>}
    </div>
  </aside>;
}
