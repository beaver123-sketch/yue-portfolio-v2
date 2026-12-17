import { randomUUID } from "node:crypto";
import { isEditor, reply, sameOrigin, clientIP, configured } from "@/lib/editor";
import { areas, type Area } from "@/lib/visit-areas";
import { historyRows, saveEvent, type Event } from "@/lib/visit-store";
import { folderById } from "@/lib/photo-registry";

export const dynamic="force-dynamic";
const ready=()=>configured && !!process.env.BLOB_READ_WRITE_TOKEN;
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const regions=new Intl.DisplayNames(["zh-CN"],{type:"region",fallback:"none"});
const cityNames=new Map(Object.entries({
  Shanghai:"上海",Beijing:"北京",Guangzhou:"广州",Shenzhen:"深圳",Hangzhou:"杭州",Suzhou:"苏州",
  Nanjing:"南京",Chengdu:"成都",Chongqing:"重庆",Wuhan:"武汉",Tianjin:"天津",Changsha:"长沙",
  Wuxi:"无锡",Ningbo:"宁波",Xiamen:"厦门",Qingdao:"青岛",Hefei:"合肥",Dongguan:"东莞",
  Foshan:"佛山",Jinan:"济南",Zhengzhou:"郑州",Fuzhou:"福州","Xi'an":"西安",Suqian:"宿迁",
}));
function locationLabel(headers:Headers) {
  const code=headers.get("x-vercel-ip-country") ?? "";
  const country=/^[A-Z]{2}$/.test(code) ? regions.of(code) : undefined;
  let city="";
  try {
    city=decodeURIComponent(headers.get("x-vercel-ip-city") ?? "").trim().slice(0,64);
  } catch { /* Country-only is fine. */ }
  if (code==="CN") city=cityNames.get(city) ?? city;
  return [country,city].filter(Boolean).join(" · ") || "地区未知";
}
function device(headers:Headers,ua:string) {
  if (/ipad|tablet|kindle|silk|android(?!.*mobile)/i.test(ua)) return "平板";
  if (headers.get("sec-ch-ua-mobile")==="?1" || /iphone|mobile|ipod/i.test(ua)) return "手机";
  return /windows|macintosh|linux|cros/i.test(ua) ? "电脑" : "设备未知";
}
function mask(ip:string) {
  if (!ip) return "";
  return ip.includes(":") ? ip.split(":").slice(0,2).join(":")+":…" : ip.split(".").slice(0,2).join(".")+".*.*";
}
let windowStart=0;
let writes=0;
export async function POST(request:Request) {
  if (!sameOrigin(request)) return reply({},403);
  const h=request.headers;
  const area=(Object.keys(areas) as Area[]).find(key=>key===h.get("x-visit-area"));
  const id=h.get("x-visit-session") ?? randomUUID();
  if (!area || !uuid.test(id)) return reply({},400);
  if (!ready()) return reply({},503);
  const ua=h.get("user-agent") ?? "";
  if (await isEditor() || /bot|spider|crawler|preview|headless|lighthouse/i.test(ua)) return new Response(null,{status:204});
  const now=Date.now();
  if (now-windowStart>=60_000) {windowStart=now;writes=0;}
  if (++writes>90) return reply({},429);
  const event:Event={id,area};
  if (h.get("x-visit-consent")==="yes" && h.get("sec-gpc")!=="1" && h.get("dnt")!=="1") {
    const work=h.get("x-visit-work");
    if (work && (folderById(work) || work==="mall" || work==="gifts")) event.work=work;
    event.detail={ip:clientIP(request),location:locationLabel(h),device:device(h,ua),returning:h.get("x-visit-return")==="yes"};
  }
  try {
    await saveEvent(event);
    return new Response(null,{status:201});
  } catch { return reply({},503); }
}
export async function GET(request:Request) {
  if (!await isEditor()) return reply({},403);
  if (!ready()) return reply({},503);
  try {
    const rows=await historyRows();
    const reveal=request.headers.get("x-reveal-visit");
    if (reveal) {
      const ip=rows.find(row=>row.id===reveal)?.detail?.ip;
      return ip ? reply({ip}) : reply({},404);
    }
    if (new URL(request.url).searchParams.has("summary")) return reply({latest:rows[0]?.time ?? 0});
    return reply({visits:rows.map(row=>({...row,detail:row.detail && {...row.detail,ip:mask(row.detail.ip)}}))});
  } catch { return reply({},503); }
}
