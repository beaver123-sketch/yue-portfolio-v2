import { collections, productCases } from "@/lib/product-cases";
import { bookOrder, creativeCases, disciplineOf, type CreativeCase } from "@/lib/creative-cases";
import { works, categories } from "@/lib/studio-content";
import { hasDemo } from "@/lib/prototypes";

export type Entry = {
  id:string; title:string; category:string; label:string; desc:string;
  stats?:[string,string][]; story?:CreativeCase; text:string;
};
type Module={label:string;ids:string[];collection?:string};
type Field={id:string; name:string; focus:string[]; modules:Module[]};
const block=(label:string,ids:string[],collection?:string):Module=>({label,ids,collection});
export const fields:Field[]=[
  {id:"product",name:"产品",focus:["commerce-insights","honor-orders","ai-gift-series"],modules:[
    block("商城 · 经营与交易",["commerce-insights","black-friday","mall-admin","party-background","recommended-sets","mall-home","mall-ranking","store-campaign","christmas-store","rare-collection","profile-themes","purchase-receipt"],"mall"),
    block("礼物 · 互动与留存",["ai-gift-series","gift-weekly-card","gift-album","gift-gallery","pk-gifts","gift-backpack","blind-box","fireworks","personalized-gifts","exclusive-gifts","limited-gifts","gift-reward-model"],"gifts"),
    block("荣誉 · 会员与履约",["honor-orders","honor-upgrade"]),
    block("平台工具与产品研究",["official-pk","room-ads","voice-comments"]),
    block("商城 · 方案探索",["charge-pack","anniversary","new-year-store","product-tiers","ride-recharge","ride-sharing","weekly-vip","monthly-brand-officer"]),
  ]},
  {id:"operations",name:"运营",focus:["just-go"],modules:[
    block("小红书 · 活动运营",["just-go","travel-experience","holiday-food-travel"]),
    block("喜马拉雅 · 渠道增长",["channel-content"]),
    block("品牌合作提案",["spring-festival-ip","march-voucher"]),
  ]},
  {id:"independent",name:"独立项目",focus:["awoo-here","beaver"],modules:[
    block("生活应用与研究",["awoo-here","beaver","party-playground"]),
    block("工作工具与个人网站",["weekflow","preface","yue-studio"]),
  ]},
  {id:"visual",name:"视觉与交互",focus:["city-posters","moon-odyssey"],modules:[
    block("信息设计与光影叙事",["city-posters","moon-odyssey"]),
    block("界面与交互",["zhishi","little-escape"]),
    block("商品视觉与主题海报",["brand-visuals","maoyisheng"]),
  ]},
  {id:"architecture",name:"建筑与空间",focus:bookOrder.slice(0,4),modules:[
    block("建筑设计",bookOrder.slice(0,4)),
    block("景观与城市研究",["future-garden","market-research"]),
  ]},
];
export const opening=["commerce-insights","just-go","awoo-here","city-posters","visitor-center"];
export const important=new Set([...fields.flatMap(f=>f.focus),"black-friday","mall-admin","party-background","gift-weekly-card","gift-album","honor-upgrade","travel-experience","holiday-food-travel","zhishi"]);

const items:Entry[]=[
  ...productCases.map(p=>({id:p.id,title:p.name,category:"产品",label:p.area,desc:p.summary,stats:p.stats,
    text:[collections[p.group].name,p.level,p.keywords,...p.chapters.flatMap(c=>[c.heading,c.copy])].join(" ")})),
  ...creativeCases.map(p=>({id:p.id,title:p.name,category:disciplineOf(p.field).label,label:p.tag,desc:p.lead,stats:p.stats,story:p,
    text:[p.year,p.role,p.summary,p.extraTags,disciplineOf(p.field).en,...p.parts.flatMap(c=>[c.title,c.text])].join(" ")})),
  ...works.filter(w=>!productCases.some(p=>p.id===w.id)).map(w=>({id:w.id,title:w.title,category:w.category,label:w.area,desc:w.summary,
    text:[w.context,w.format,w.year,...w.decisions.map(d=>d.title)].join(" ")})),
];
const records=new Map(items.map(item=>[item.id,item]));
export const entry=(id:string)=>records.get(id)!;
export const fieldHrefByName=(name:string)=>name===categories[0]?"/portfolio":"/portfolio?category="+encodeURIComponent(name);
export const workCount=items.length;

export function catalogue(category:string,query:string){
  const term=query.trim().toLowerCase();
  const matched=fields.filter(f=>category==="全部"||category===f.name).map(f=>{
    const modules=f.modules.map(m=>({...m,ids:m.ids.filter(id=>{
      if(!term)return true;
      const item=entry(id);
      return [m.label,item.category,item.title,item.desc,item.label,item.text,hasDemo(id)?"HTML 交互原型":"",important.has(id)?"重点项目":""].some(v=>v.toLowerCase().includes(term));
    })})).filter(m=>m.ids.length);
    return {...f,modules,count:modules.reduce((s,m)=>s+m.ids.length,0)};
  }).filter(f=>f.count);
  return {matched,total:matched.reduce((s,f)=>s+f.count,0)};
}
