import {createHash, createHmac, timingSafeEqual} from "node:crypto";
import {cookies} from "next/headers";

export const cookieName="__Host-yue-editor";
export const lifetime=8*60*60;
const secret=process.env.PORTFOLIO_EDITOR_PASSWORD;
function equal(a:string,b:string){
  const hash=(s:string)=>createHash("sha256").update(s).digest();
  return timingSafeEqual(hash(a),hash(b));
}
export function validPassword(s:unknown){
  return !!secret && secret.length>=24 && typeof s==="string" && equal(s,secret);
}
export function session(until:number) {
  return until+"."+createHmac("sha256",secret!).update("yue-editor:"+until).digest("hex");
}
export async function isEditor(){
  if(!secret || secret.length<24)return false;
  const value=(await cookies()).get(cookieName)?.value??"";
  const until=Number(value.split(".")[0]);
  return Number.isSafeInteger(until)&&until>Date.now()&&equal(value,session(until));
}
export function sameOrigin(request:Request){
  return request.headers.get("origin")===new URL(request.url).origin;
}
export function reply(data:unknown,status=200){
  return Response.json(data,{status,headers:{"Cache-Control":"private, no-store"}});
}
