"use client";

import { useEffect, useRef, useState } from "react";
import { Clock3, X } from "lucide-react";
import { areas, type Visit } from "@/lib/visit-areas";
import styles from "./visit-history.module.css";

const seenKey="yue:visits-read";
const clock=new Intl.DateTimeFormat("zh-CN",{
  timeZone:"Asia/Shanghai", month:"2-digit", day:"2-digit",
  hour:"2-digit", minute:"2-digit", hourCycle:"h23",
});
function lastRead() {
  try { return Number(localStorage.getItem(seenKey)) || 0; } catch { return 0; }
}

function Address({row}:{row:Visit}) {
  const [value,setValue]=useState("");
  const [busy,setBusy]=useState(false);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    if (!value) return;
    const timer=setTimeout(()=>setValue(""),20000);
    return ()=>clearTimeout(timer);
  },[value]);
  async function reveal() {
    if (value) {setValue("");return;}
    setBusy(true);
    try {
      const res=await fetch("/api/visits",{cache:"no-store",headers:{"X-Reveal-Visit":row.id}});
      if (!res.ok) throw Error();
      setValue((await res.json()).ip);
      setFailed(false);
    } catch { setFailed(true); } finally { setBusy(false); }
  }
  if (!row.detail?.ip) return <span>IP 未知</span>;
  return <span className={styles.address}>IP {value || row.detail.ip}
    <button type="button" onClick={reveal} disabled={busy}>{busy?"读取中":value?"隐藏":failed?"重试":"查看完整 IP"}</button>
  </span>;
}

export function VisitHistory() {
  const dialog=useRef<HTMLDialogElement>(null);
  const [open,setOpen]=useState(false);
  const [rows,setRows]=useState<Visit[]>();
  const [latest,setLatest]=useState(0);
  const [read,setRead]=useState(0);
  const [error,setError]=useState("");
  const [refresh,setRefresh]=useState(0);
  const [limit,setLimit]=useState(20);
  const unread=latest>read;
  function show() {
    dialog.current?.showModal();
    setOpen(true);
  }
  useEffect(()=>{
    setRead(lastRead());
    if (new URLSearchParams(location.search).get("edit")==="visits") show();
    const syncRead=()=>setRead(lastRead());
    window.addEventListener("storage",syncRead);
    return ()=>window.removeEventListener("storage",syncRead);
  },[]);
  useEffect(()=>{
    const controller=new AbortController();
    async function load() {
      if (document.hidden) { setRows(undefined);return; }
      try {
        const result=await fetch(open?"/api/visits":"/api/visits?summary=1",{cache:"no-store",signal:controller.signal});
        if (!result.ok) {
          setRows(undefined);
          setError(result.status===403?"登录已过期，请刷新页面重新登录。":"暂时无法获取记录，请稍后重试。");
          return;
        }
        const data=await result.json();
        if (controller.signal.aborted || document.hidden) return;
        if (open) setRows(data.visits);
        setLatest(open ? data.visits[0]?.time ?? 0 : data.latest);
        setError("");
      } catch {
        if (!controller.signal.aborted) {setRows(undefined);setError("连接失败，请稍后重试。");}
      }
    }
    void load();
    document.addEventListener("visibilitychange",load);
    const interval=window.setInterval(load,120_000);
    return ()=>{
      controller.abort();
      document.removeEventListener("visibilitychange",load);
      window.clearInterval(interval);
    };
  },[open,refresh]);
  function close() {
    if (rows && latest>read) {
      setRead(latest);
      try { localStorage.setItem(seenKey,String(latest)); } catch {}
    }
    setOpen(false); setRows(undefined); setLimit(20);
    const url=new URL(location.href);
    if (url.searchParams.get("edit")==="visits") {
      url.searchParams.delete("edit");
      history.replaceState(history.state,"",url);
    }
  }
  return <>
    <button type="button" className={styles.trigger} aria-label={unread?"访问记录，有新访问":"访问记录"} title="访问记录" onClick={show}>
      <Clock3 size={17} strokeWidth={1.6}/>{unread && <i/>}
    </button>
    <dialog className={styles.panel} ref={dialog} onClose={close} aria-labelledby="visits-title">
      <header><h2 id="visits-title">访问记录</h2>
        <button aria-label="关闭访问记录" onClick={()=>dialog.current?.close()}><X size={19}/></button>
      </header>
      {error && <p role="status">{error} <button onClick={()=>setRefresh(n=>n+1)}>重试</button></p>}
      {!rows && !error && <p>正在读取…</p>}
      {rows && <>
        <p>近 30 天共 <b>{rows.length}</b> 次访问{unread && <> · {rows.filter(row=>row.time>read).length} 次新访问</>}</p>
        {rows.length ? <ol aria-label="访问历史">
          {rows.slice(0,limit).map(row=><li key={row.id}>
            <div className={styles.title}>
              <strong>{areas[row.area]}{row.time>read && <i aria-label="新访问"/>}</strong>
              <time dateTime={new Date(row.time).toISOString()}>{clock.format(row.time)}</time>
            </div>
            {row.detail ? <>
              <div className={styles.meta}><b>{row.detail.returning?"回访":"首次记录"}</b>
                <span>{row.detail.device}</span><span>{row.detail.location}</span></div>
              <Address row={row}/>
              <div className={styles.works}>浏览作品　{row.works.join("、") || "暂无作品详情记录"}</div>
            </> : <span>仅记录时间和入口</span>}
          </li>)}
          {rows.length>limit && <li><button onClick={()=>setLimit(n=>n+20)}>查看更多记录</button></li>}
        </ol> : <div className={styles.empty}>还没有访问记录</div>}
      </>}
      <footer>北京时间 · 同一浏览器间隔不足 30 分钟合并为一次。回访按该浏览器近 30 天的详细记录判断，地区为 IP 估算。</footer>
    </dialog>
  </>;
}
