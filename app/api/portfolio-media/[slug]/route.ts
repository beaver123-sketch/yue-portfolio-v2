import {list,del} from "@vercel/blob";
import {handleUpload} from "@vercel/blob/client";
import {folderById, folders} from "@/lib/photo-registry";
import {imageTypes,maxPhotoBytes} from "@/lib/portfolio-media";
import {isEditor,sameOrigin,reply} from "@/lib/editor";

export const dynamic="force-dynamic";
type Route={params:Promise<{slug:string}>};
const root="portfolio-v1/";
const missing=()=>reply({error:"配图位置不存在"},404);
function slotOf(request:Request,slug:string){
  const slot=new URL(request.url).searchParams.get("slot");
  return slot && folderById(slug)?.slots.some(p=>p.id===slot)?root+slug+"/"+slot:null;
}
export async function GET(request:Request,{params}:Route){
  const {slug}=await params;
  if(slug!=="index"&&!folderById(slug))return missing();
  const editable=await isEditor();
  const prefix=slug==="index"?root:root+slug+"/";
  try {
    const files=new Map<string,string>();
    if(process.env.BLOB_READ_WRITE_TOKEN){
      const {blobs}=await list({prefix,limit:1000});
      for(const b of blobs)files.set(b.pathname.slice(prefix.length),b.url+"?v="+b.uploadedAt.getTime());
    }
    if(slug!=="index")return reply({editable,photos:Object.fromEntries(files)});
    const covers:Record<string,string>={};
    const projects=folders.map(({id,name,group,slots})=>{
      const src=files.get(id+"/cover");
      if(src)covers[id]=src;
      return {id,name,group,total:slots.length,count:slots.filter(p=>p.art||files.has(id+"/"+p.id)).length};
    });
    return reply({editable,covers,projects:editable?projects:[]});
  }catch{
    if(!editable)return reply({editable:false,photos:{},covers:{},projects:[]});
    return reply({error:"配图服务暂时不可用"},503);
  }
}
export async function POST(request:Request,{params}:Route){
  if(!sameOrigin(request)||!await isEditor())return reply({error:"请登录配图管理"},403);
  const key=slotOf(request,(await params).slug);
  if(!key)return missing();
  try {
    const body=await request.json();
    if(body?.type!=="blob.generate-client-token")return reply({},400);
    return reply(await handleUpload({request,body,onBeforeGenerateToken:async (pathname:string)=>{
      if(pathname!==key)throw Error("Invalid path");
      return {allowedContentTypes:[...imageTypes],maximumSizeInBytes:maxPhotoBytes,
        addRandomSuffix:false,allowOverwrite:true,cacheControlMaxAge:60,validUntil:Date.now()+10*60*1000};
    }}));
  }catch{return reply({error:"无法获取上传权限，请刷新页面后重试。"},400)}
}
export async function DELETE(request:Request,{params}:Route){
  if(!sameOrigin(request)||!await isEditor())return reply({error:"请登录配图管理"},403);
  const key=slotOf(request,(await params).slug);
  if(!key)return missing();
  await del(key);
  return reply({removed:true});
}
