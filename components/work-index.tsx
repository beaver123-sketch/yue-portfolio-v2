import { ArrowDown, ArrowUp, ArrowUpRight, AppWindow, ArrowRight, FileCheck2, ScanLine, ClipboardCheck } from "lucide-react";
import { bookNumber, creativeById } from "@/lib/creative-cases";
import { entry, important, opening, fieldHrefByName, catalogue, type Entry } from "@/lib/work-index";
import { hasDemo } from "@/lib/prototypes";
import { IndexCover } from "@/components/portfolio-images";
import { TileArt } from "@/components/creative-portfolio";
import { CollectionArt } from "@/components/portfolio-art";

const link=(id:string)=>"/portfolio/"+id;
type Field=ReturnType<typeof catalogue>["matched"][number];
const captions:Record<string,string>={
  "commerce-insights":"全年经营保持平稳，11 月首周售出 2.15 万件。",
  "just-go":"32.05 万篇活动笔记 · 累计曝光 60.1 亿",
  "awoo-here":"多猫日常、健康记录与一间像素小窝",
  "city-posters":"从哥本哈根的街道到一组阅读海报",
  "visitor-center":"临水旧建筑的改造与参观动线",
  "ai-gift-series":"从点亮三款到五款，用户在哪里停下？",
  "honor-orders":"拆开三种订单来源，追踪四类权益的交付",
  "beaver":"从家庭空间与日常动线研究家用机器人",
  "moon-odyssey":"用舞台光影讲述四幕中秋神话",
};
function Cover({item}:{item:Entry}){
  if(item.story && !["beaver","honor-upgrade"].includes(item.id))return <TileArt item={item.story}/>;
  let art;
  switch(item.id){
    case "commerce-insights":art=<div className="wi-ledger">
      <div><span>11 月首周</span><span>较前一周</span></div>
      <div><span>商品销量</span><i><em/></i><strong>+30.0%</strong></div>
      <div><span>金币消费</span><i><em/></i><strong>+15.34%</strong></div>
    </div>;break;
    case "honor-orders":art=<div className="wi-steps"><span><FileCheck2/>订单录入</span><ArrowRight/><span><ScanLine/>跟进处理</span><ArrowRight/><span><ClipboardCheck/>交付留痕</span></div>;break;
    case "ai-gift-series":art=<CollectionArt group="gifts"/>;break;
    case "awoo-here":art=<><img className="wi-cat" src="/plates/awoo.svg" alt=""/><img className="wi-cat-icon" src="/plates/awoo.png" alt=""/></>;break;
    case "beaver": art=<div className="wi-research">
      <svg viewBox="0 0 350 160" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="2.8"><path d="M28 139V22H321V139H159M94 139H28M104 22V67M104 98V139M234 22V92H265M294 92H321"/>
        <path strokeWidth="1" d="M29 84H63V138H29M30 23H60V72H30M239 30H280V72H239ZM304 114H319V137H304ZM156 61V132A62 62 0 0 1 94 139M149 74H208V32H149Z"/></g>
        <path d="M59 51H84V82H126V105H197Q221 105 221 126H277V58H304" stroke="#d59f50" strokeDasharray="5 4" strokeWidth="2.7" />
        <g fill="#d59f50"><circle cx="59" cy="51" r="5"/><circle cx="304" cy="58" r="5"/><circle cx="126" cy="105" r="5"/></g>
      </svg></div>;break;
    default:art=null;
  }
  return <div className={"ys-art wi-illustration art-"+item.id} aria-hidden="true"><IndexCover id={item.id} name={item.title}>{art}</IndexCover></div>
}
function DemoMark({id}:{id:string}){
  return hasDemo(id)?<span className="wi-demo"><AppWindow size={14}/>原型</span>:null;
}
function Card({id,overall=false}:{id:string;overall?:boolean}){
  const item=entry(id);
  const number=bookNumber(id);
  return <a className={"wi-card wi-"+id} href={link(id)}>
    <Cover item={item}/>
    <div className="wi-credit">{overall?item.category:item.label}{number&&<span> / {number}</span>}<DemoMark id={id}/></div>
    <div className="wi-name"><h3>{item.title}</h3><ArrowUpRight size={20} strokeWidth={1.6}/></div>
    <p>{captions[id]??item.desc}</p>
  </a>;
}
function Board({id}:{id:string}){
  const item=entry(id);
  return <a className="wi-board" href={link(id)}>
    <div className="wi-board-name"><strong>{bookNumber(id)||"研"}</strong><div><h3>{item.title}</h3><p>{item.label}</p></div><ArrowUpRight size={21}/></div>
    <Cover item={item}/><p>{item.desc}</p>
  </a>;
}
function Highlight({id}:{id:string}){
  const item=entry(id);
  const stat=item.stats?.[0];
  return <a href={link(id)} className="wi-highlight">
    <div className="wi-credit">{item.label}<DemoMark id={id}/></div>
    <div className="wi-name"><h3>{item.title}</h3><ArrowUpRight size={18}/></div>
    <p>{item.desc}</p>
    {stat&&<div className="wi-number"><strong>{stat[0]}</strong>{stat[1]}</div>}
  </a>;
}
function Row({id,detail}:{id:string;detail:boolean}){
  const item=entry(id);
  const stat=item.stats?.[0];
  const mark=important.has(id);
  return <a className={"wi-item"+(mark?" key":"")} href={link(id)}>
    <div className="wi-row-main">
      <div>{bookNumber(id)&&<b>{bookNumber(id)}</b>}<h4>{item.title}</h4><DemoMark id={id}/></div>
      {(mark||detail)&&<p>{captions[id]??item.desc}</p>}
    </div>
    {(!detail||stat)&&<small>{stat&&mark?<><strong>{stat[0]}</strong>{stat[1]}</>:item.label}</small>}
    <ArrowUpRight size={16} strokeWidth={1.6}/>
  </a>;
}
function OperationsLead(){
  const lead=creativeById("just-go")!;
  return <a className="ys-headline" href={link(lead.id)}>
    <div className="ys-headline-copy">
      <div className="ys-meta">{lead.tag}</div>
      <h3>先出发再说<span>这一次邮轮出海</span></h3><p>{lead.lead}</p>
      <dl>{lead.stats?.slice(0,2).map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <span className="yc-more">查看活动复盘</span>
    </div>
    <TileArt item={lead}/>
  </a>;
}
function Heading({title,ids}:{title:string;ids:string[]}){
  return <div className="wi-mini-head"><h3>{title}</h3><small>{ids.length} 项</small></div>;
}
function OverviewField({field,query}:{field:Field;query:boolean}){
  return <section id={field.id} className={"wi-field "+field.id}>
    <div className="wi-field-title">
      <h2>{field.name}<span>{field.count}</span></h2>
      <a href={fieldHrefByName(field.name)}>进入{field.name}<ArrowUpRight size={16}/></a>
    </div>
    {field.modules.map(m=><div className="wi-group" key={m.label}>
      <Heading title={m.label} ids={m.ids}/>
      <div className="wi-lines">{m.ids.map(id=><Row id={id} detail={query} key={id}/>)}</div>
    </div>)}
  </section>;
}
function Subject({field}:{field:Field}){
  const arch=field.id==="architecture";
  return <div className={"wi-subject "+field.id}>
    <div className="wi-caption"><h2>{arch?"建筑设计":"重点项目"}</h2><span>{field.name} · 共 {field.count} 项</span></div>
    {field.id==="operations"?<OperationsLead/>:
      <div className={"wi-showcase count-"+field.focus.length}>
        {field.focus.map(id=>arch?<Board key={id} id={id}/>:<Card id={id} key={id}/>)}
      </div>}
    {field.modules.map(m=>{
      const rest=m.ids.filter(id=>!field.focus.includes(id));
      if(!rest.length)return null;
      const visual=field.id==="visual";
      const leads=visual||arch?rest:rest.filter(id=>important.has(id)||id==="channel-content"||id==="official-pk"||id==="party-playground");
      const small=rest.filter(id=>!leads.includes(id));
      return <section className="wi-submodule" key={m.label}>
        <div className="wi-subhead"><h2>{m.label}</h2>
          {m.collection&&<a href={link(m.collection)}>查看{m.collection==="gifts"?"礼物":"商城"}专题<ArrowUpRight size={15}/></a>}
        </div>
        {!!leads.length&&<div className={"wi-support count-"+leads.length}>
          {leads.map(id=>arch?<Board key={id} id={id}/>:visual?<Card id={id} key={id}/>:<Highlight id={id} key={id}/>)}
        </div>}
        {!!small.length&&<div className="wi-lines">
          {small.map(id=><Row key={id} id={id} detail/>)}
        </div>}
      </section>;
    })}
    {field.id==="independent"&&<section className="wi-submodule"><div className="wi-subhead"><h2>相关作品 · 界面与交互</h2><a href={fieldHrefByName("视觉与交互")}>视觉与交互<ArrowUpRight size={15}/></a></div>
      <div className="wi-support count-2"><Card id="zhishi"/><Card id="little-escape"/></div></section>}
  </div>
}
export function WorkIndex({matched,total,category,query}:ReturnType<typeof catalogue>&{category:string;query:string}){
  if(!total)return null;
  if(category!=="全部"&&!query)return <Subject field={matched[0]}/>;
  return <>
    {!query&&<section className="wi-first" aria-labelledby="wi-featured">
      <div className="wi-caption"><h2 id="wi-featured">代表作品</h2><a href="#directory">全部 {total} 个项目<ArrowDown size={15}/></a></div>
      <div className="wi-showcase opening">{opening.map(id=><Card key={id} id={id} overall/>)}</div>
    </section>}
    <section id="directory" className={"wi-directory"+(query?" is-search":"")}>
      <div className="wi-dir-title">
        <h2>{query?"搜索结果":"完整目录"}<span>{total} 项</span></h2>
        {query?<a href={fieldHrefByName(category)}>清空搜索</a>:<nav aria-label="快速定位">
          {matched.map(f=><a key={f.id} href={"#"+f.id}>{f.name} <span>{f.count}</span></a>)}
        </nav>}
      </div>
      {matched.map(field=><OverviewField key={field.id} field={field} query={!!query}/>)}
    </section>
  </>;
}
export function IndexFoot({total}:{total:number}){
  return <div className="wi-foot"><span>共 {total} 个项目</span><a href="#works-top">返回顶部<ArrowUp size={15}/></a></div>;
}
