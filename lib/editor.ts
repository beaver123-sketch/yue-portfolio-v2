import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import { cookies } from "next/headers";

export const cookieName = "__Host-yue-editor";
export const lifetime = 8 * 60 * 60;
const verifier = process.env.PORTFOLIO_EDITOR_PASSWORD ?? "";
const key = process.env.VISIT_DATA_KEY ?? "";
export const configured = /^scrypt:[a-f0-9]{32}:[a-f0-9]{64}$/.test(verifier) && /^[a-f0-9]{64}$/.test(key);

export function validPassword(s:unknown) {
  if (!configured || typeof s !== "string" || !s || s.length > 256) return false;
  const [, salt, hash] = verifier.split(":");
  return timingSafeEqual(scryptSync(s, salt, 32), Buffer.from(hash,"hex"));
}
export function session(until:number) {
  return until+"."+createHmac("sha256",key).update("editor-v2:"+verifier+":"+until).digest("hex");
}
export async function isEditor(){
  if (!configured) return false;
  const value=(await cookies()).get(cookieName)?.value ?? "";
  const until=Number(value.split(".")[0]);
  if (!Number.isSafeInteger(until) || until <= Date.now()) return false;
  const expected=Buffer.from(session(until));
  const actual=Buffer.from(value);
  return expected.length===actual.length && timingSafeEqual(expected,actual);
}
export function clientIP(request:Request) {
  const address=(request.headers.get("x-vercel-forwarded-for") ??
    request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  return isIP(address) ? address : "";
}
export function sameOrigin(request:Request){
  return request.headers.get("origin")===new URL(request.url).origin;
}
export function reply(data:unknown,status=200){
  return Response.json(data,{status,headers:{"Cache-Control":"private, no-store"}});
}
