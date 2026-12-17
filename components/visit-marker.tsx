"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { entryArea } from "@/lib/visit-areas";

const key = "yue:last-active";
const gap = 30 * 60_000;

export function VisitMarker() {
  const path = usePathname();
  useEffect(() => {
    const area = entryArea(path);
    if (!area || window.top !== window || new URLSearchParams(location.search).has("edit")) return;
    let timer: number;
    function visible() {
      clearTimeout(timer);
      if (document.visibilityState !== "visible") return;
      timer = window.setTimeout(async () => {
        const now = Date.now();
        try {
          const previous = Number(localStorage.getItem(key));
          localStorage.setItem(key, String(now));
          if (previous <= now && now - previous < gap) return;
        } catch {
          // Without storage, skip internal navigation and reloads.
          if (document.referrer.startsWith(location.origin + "/") ||
              (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming)?.type === "reload") return;
        }
        try {
          const response = await fetch("/api/visits", {
            method: "POST", headers: {"X-Visit-Area": area!}, keepalive: true, referrerPolicy: "no-referrer",
          });
          if (!response.ok) throw Error();
        } catch {
          try { if (localStorage.getItem(key) === String(now)) localStorage.removeItem(key); } catch {}
        }
      }, 900);
    }
    visible();
    document.addEventListener("visibilitychange", visible);
    return () => { clearTimeout(timer); document.removeEventListener("visibilitychange", visible); };
  }, [path]);
  return null;
}
