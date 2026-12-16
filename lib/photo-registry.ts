import { productCases, slotsFor, collections, findCase } from "@/lib/product-cases";
import { creativeCases, disciplineOf, platesFor, type Plate } from "@/lib/creative-cases";
import { works } from "@/lib/studio-content";

export const extraPlates:Record<string,Plate[]>={
  "awoo-here":[{id:"cover",label:"AWOO · 猫在呢 · 手机端首页实机截图"},{id:"profile",label:"多猫切换与健康档案"},{id:"room",label:"像素小窝互动界面"}],
  "honor-orders":[{id:"cover",label:"脱敏后的荣誉订单后台"},{id:"process",label:"用户订单、海外员工录入与区域录入流程"},{id:"history",label:"状态回退或操作记录，隐藏个人信息"}]
};
export const folders=[
  ...productCases.map(p=>({id:p.id,name:p.name,group:collections[p.group].name,slots:slotsFor(p).map(([id,label]):Plate=>({id,label}))})),
  ...creativeCases.map(p=>({id:p.id,name:p.name,group:disciplineOf(p.field).label,slots:platesFor(p)})),
  ...works.filter(p=>!findCase(p.id)).map(p=>({id:p.id,name:p.title,group:p.category,slots:extraPlates[p.id]??[]})),
];
export const folderById=(id:string)=>folders.find(g=>g.id===id);

