import { createCipheriv, createDecipheriv, createHmac, randomBytes } from "node:crypto";
import { list, put } from "@vercel/blob";
import { areas, type Area, type Visit } from "./visit-areas";
import { folderById } from "./photo-registry";

const prefix="visits-v2/";
const legacy="visits-v1/";
const days=30;
const dataKey=()=>Buffer.from(process.env.VISIT_DATA_KEY!,"hex");

export type Event = {
  id:string;
  area:Area;
  work?:string;
  detail?:Visit["detail"];
};

// The photo store is public. Its body is always one inert byte. An authenticated,
// randomly encrypted token lets the owner read the log via list without issuing
// a separate GET per event. No object URL is returned or logged.
export async function saveEvent(event:Event) {
  const iv=randomBytes(12);
  const cipher=createCipheriv("aes-256-gcm",dataKey(),iv);
  cipher.setAAD(Buffer.from(prefix));
  const token=Buffer.concat([iv,cipher.update(JSON.stringify(event),"utf8"),cipher.final(),cipher.getAuthTag()]);
  await put(prefix+token.toString("base64url"),"1",{
    access:"public",contentType:"text/plain",ttlDays:days,addRandomSuffix:false,
  });
}
function openEvent(path:string):Event|undefined {
  if (path.startsWith(legacy)) {
    const [id,tag]=path.slice(legacy.length).split(".");
    const area=(Object.keys(areas) as Area[]).find(label=>createHmac("sha256",process.env.BLOB_READ_WRITE_TOKEN!)
      .update(legacy+id+"/"+label).digest("hex").slice(0,16)===tag);
    return area ? {id:"old-"+id,area} : undefined;
  }
  if (!path.startsWith(prefix)) return;
  const token=Buffer.from(path.slice(prefix.length),"base64url");
  const decipher=createDecipheriv("aes-256-gcm",dataKey(),token.subarray(0,12));
  decipher.setAAD(Buffer.from(prefix));
  decipher.setAuthTag(token.subarray(-16));
  return JSON.parse(Buffer.concat([decipher.update(token.subarray(12,-16)),decipher.final()]).toString("utf8"));
}
export async function historyRows() {
  const cutoff=Date.now()-days*86_400_000;
  const events:{time:number;event:Event}[]=[];
  let cursor:string|undefined;
  do {
    const page=await list({prefix:"visits-v",cursor,limit:1000});
    for (const blob of page.blobs) {
      const time=blob.uploadedAt.getTime();
      if (time<cutoff) continue;
      const event=openEvent(blob.pathname);
      if (event) events.push({time,event});
    }
    cursor=page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const groups=new Map<string,Visit>();
  for (const {time,event} of events.sort((a,b)=>a.time-b.time)) {
    const {id,area,detail,work}=event;
    let row=groups.get(id);
    if (!row) {
      row={id,area,time,works:[]};
      groups.set(id,row);
    }
    if (!row.detail && detail) row.detail=detail;
    if (work) {
      const name=folderById(work)?.name ?? (work==="mall"?"商城专题":work==="gifts"?"礼物专题":undefined);
      if (name && !row.works.includes(name)) row.works.push(name);
    }
  }
  return [...groups.values()].reverse();
}
