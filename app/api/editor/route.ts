import {cookies} from "next/headers";
import {reply,sameOrigin,cookieName,validPassword,session,lifetime} from "@/lib/editor";
export async function POST(request:Request){
  if(!sameOrigin(request)||request.headers.get('content-type')!=='application/json')return reply({},403);
  const body=await request.json().catch(()=>null);
  if(!body?.logout&&!validPassword(body?.password))return reply({error:"口令无效"},403);
  (await cookies()).set(cookieName,body.logout?"":session(Date.now()+lifetime*1000),
    {secure:true,httpOnly:true,sameSite:"strict",path:"/",maxAge:body.logout?0:lifetime});
  return reply({ok:true});
}
