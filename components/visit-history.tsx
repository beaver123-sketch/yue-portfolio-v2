"use client";

import { useEffect, useRef, useState } from "react";
import { Clock3, X } from "lucide-react";
import { areas, type Visit } from "@/lib/visit-areas";
import styles from "./visit-history.module.css";

const seenKey = "yue:visits-read";
const clock = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", month:"2-digit", day:"2-digit",
  hour:"2-digit", minute:"2-digit", hourCycle:"h23",
});
function lastRead() {
  try { return Number(localStorage.getItem(seenKey)) || 0; } catch { return 0; }
}

export function VisitHistory() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [rows, setRows] = useState<Visit[]>();
  const [read, setRead] = useState(0);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const latest = rows?.[0]?.time ?? 0;
  const unread = latest > read;
  useEffect(() => {
    setRead(lastRead());
    if (new URLSearchParams(location.search).get("edit") === "visits") dialog.current?.showModal();
    const syncRead = () => setRead(lastRead());
    window.addEventListener("storage", syncRead);
    return () => window.removeEventListener("storage", syncRead);
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      if (document.hidden) return;
      try {
        const result = await fetch("/api/visits", {cache:"no-store", signal:controller.signal});
        if (!result.ok) {
          setError(result.status === 403 ? "登录已过期，请刷新页面重新登录。" : "暂时无法获取记录，请稍后重试。");
          return;
        }
        setRows((await result.json()).visits);
        setError("");
      } catch {
        if (!controller.signal.aborted) setError("连接失败，请稍后重试。");
      }
    }
    void load();
    document.addEventListener("visibilitychange", load);
    const interval = window.setInterval(load, 120_000);
    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", load);
      window.clearInterval(interval);
    };
  }, [refresh]);
  function close() {
    if (latest > read) {
      setRead(latest);
      try { localStorage.setItem(seenKey, String(latest)); } catch {}
    }
    const url = new URL(location.href);
    if (url.searchParams.get("edit") === "visits") {
      url.searchParams.delete("edit");
      history.replaceState(history.state, "", url);
    }
  }
  return <>
    <button type="button" className={styles.trigger} aria-label={unread ? "访问记录，有新访问" : "访问记录"}
      title="访问记录" onClick={() => { dialog.current?.showModal(); setRefresh(n=>n+1); }}>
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
        {rows.length ? <ol aria-label="最近访问">
          {rows.slice(0,50).map(({area,time},i)=><li key={time+"-"+i}>
            <span>{areas[area]}{time>read && <i aria-label="新访问"/>}</span>
            <time dateTime={new Date(time).toISOString()}>{clock.format(time)}</time>
          </li>)}
        </ol> : <div className={styles.empty}>还没有访问记录</div>}
      </>}
      <footer>按北京时间显示最近 50 次访问的入口。同一浏览器间隔不足 30 分钟的访问合并计算，不含已登录的管理操作。</footer>
    </dialog>
  </>;
}
