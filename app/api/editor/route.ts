import { cookies } from "next/headers";
import { createHmac } from "node:crypto";
import { reply, sameOrigin, cookieName, validPassword, session, lifetime, clientIP, configured } from "@/lib/editor";

// Short-lived, per-instance login throttling. Never keep raw addresses here.
const attempts = new Map<string, {expires:number; count:number}>();
export async function POST(request:Request) {
  if (!sameOrigin(request) || request.headers.get("content-type") !== "application/json") return reply({},403);
  if (!configured) return reply({},503);
  if (Number(request.headers.get("content-length"))>2048) return reply({},413);
  const body=await request.json().catch(()=>null);
  const logout=body?.logout===true;
  if (!logout) {
    const now=Date.now();
    const id=createHmac("sha256",process.env.VISIT_DATA_KEY!).update("limit:"+clientIP(request)).digest("hex");
    for (const [k,attempt] of attempts) if (attempt.expires <= now) attempts.delete(k);
    const attempt=attempts.get(id) ?? {expires:now+5*60_000,count:0};
    if (attempt.count>=6 || attempts.size>5000) return reply({},429);
    if (!validPassword(body?.password)) {
      attempts.set(id,{...attempt,count:attempt.count+1});
      return reply({},403);
    }
    attempts.delete(id);
  }
  (await cookies()).set(cookieName,logout?"":session(Date.now()+lifetime*1000),
    {secure:true,httpOnly:true,sameSite:"strict",path:"/",maxAge:logout?0:lifetime});
  return reply({ok:true});
}
