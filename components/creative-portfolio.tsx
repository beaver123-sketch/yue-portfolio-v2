import { PrototypeView } from "@/components/prototype-view";
import { prototypes } from "@/lib/prototypes";
import { bookNumber, type CreativeCase, type Discipline, type Plate, creativeCases, disciplineOf, fieldHref, platesFor } from "@/lib/creative-cases";
import { artPath } from "@/lib/portfolio-media";
import { CasePhotos, PhotoAction, PhotoHint, PhotoSlot } from "@/components/case-photos";
import { IndexCover } from "@/components/portfolio-images";
import { BookOpenText, Telescope, Network, MapPinned, CalendarRange, AudioLines, Ticket, Sparkles } from "lucide-react";
const media=(id:string, alt="")=><img key={id} src={artPath(id)} loading="lazy" alt={alt}/>;
const path=(item:CreativeCase)=>"/portfolio/"+item.id;
const badge:Record<string,typeof Ticket>={
  "travel-experience":MapPinned, "holiday-food-travel":CalendarRange, "channel-content":AudioLines, "spring-festival-ip":Sparkles, "march-voucher":Ticket
};

export function TileArt({item}:{item:CreativeCase}){
  const art=item.cover.art;
  let body;
  switch(item.id){
    case "just-go": body=<>{media("go-redeem")}{media("go-kv")}</>;break;
    case "city-posters": body=<>{["city-1","city-2","city-5"].map(id=>media(id))}</>;break;
    case "little-escape": body=<>{media("escape-1")}{media("escape-2")}</>;break;
    case "brand-visuals": body=<>{["brand-1-1","brand-2-1","brand-3-1"].map(id=>media(id))}</>;break;
    case "maoyisheng":body=<div className="ys-typeset"><b>茅以升</b><span>科学家精神　/　主题海报</span></div>;break;
    case "market-research":body=<div className="ys-research-figure"><span><Telescope/>空间</span><span><Network/>事件</span><span><BookOpenText/>媒介</span></div>;break;
    default:body=art?media(art,item.cover.label):null;
  }
  return <div className={"ys-art art-"+item.id} aria-hidden="true"><IndexCover id={item.id} name={item.name}>{body}</IndexCover></div>;
}
function SmallCard({item}:{item:CreativeCase}) {
  return <li><a href={path(item)}><TileArt item={item}/>
    <div className="ys-tile-info"><h3>{item.name}</h3><span>{item.year}</span></div>
    <div className="ys-tile-tag">{item.tag}</div>
  </a></li>;
}
export function CreativeSection({field,items,filtered=false}:{field:Discipline; items:CreativeCase[];filtered?:boolean}){
  const section=disciplineOf(field);
  const list=items.filter(x=>x.field===field);
  if(!list.length)return null;
  const lead=list.find(x=>x.id==="just-go");
  return <section className={"ys-section "+field}>
    <div className="ys-section-head">
      <h2>{section.label} <span>{list.length}</span></h2>
      {filtered?<span>{section.en}</span>:<a href={fieldHref(field)}>单独查看{section.label}</a>}
    </div>
    {lead&&<a className="ys-headline" href={path(lead)}>
      <div className="ys-headline-copy">
        <div className="ys-meta">重点案例　/　{lead.tag}</div>
        <h3>先出发再说<span>这一次邮轮出海</span></h3>
        <p>{lead.lead}</p>
        <dl>{lead.stats?.slice(0,2).map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <span className="yc-more">查看活动复盘</span>
      </div>
      <TileArt item={lead}/>
    </a>}
    {field==="operations"?<ul className="ys-ops-list">{list.filter(x=>x!==lead).map(item=>{
      const Icon=badge[item.id]??Ticket;
      const result=item.stats?.[0];
      return <li key={item.id}><a href={path(item)}>
        <div className="ys-ops-icon" aria-hidden="true"><IndexCover id={item.id} name={item.name}><Icon size={23} strokeWidth={1.55}/></IndexCover></div>
        <div><h3>{item.name}</h3><p>{item.lead}</p></div>
        <div className="ys-ops-number">{result?<><b>{result[0]}</b><small>{result[1]}</small></>:<span>品牌合作提案</span>}</div>
      </a></li>
    })}</ul>:<ul className="ys-grid">{list.map(item=><SmallCard key={item.id} item={item}/>)}</ul>}
  </section>;
}

function Figure({p}:{p:Plate}){
  return <PhotoSlot slot={p.id} label={p.label}/>;
}
function Chapter({part,order}:{part:CreativeCase["parts"][number];order:number}){
  return <section className="ys-part" id={"part-"+order}>
    <div className="ys-part-copy">
      <h2>{part.title}</h2>
      <p>{part.text}</p>
      {part.points&&<dl className="ys-points">{part.points.map(([label,text])=><div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>}
    </div>
    {part.images&&<div className={"ys-plates ys-"+(part.layout||"wide")}>{part.images.map(pic=><Figure p={pic} key={pic.id}/>)}</div>}
    {part.table&&<figure className="ys-table"><table>
      <thead><tr>{part.table.columns.map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>{part.table.rows.map(([label,...row])=><tr key={label}><th scope="row">{label}</th>{row.map((n,i)=><td key={i}>{n}</td>)}</tr>)}</tbody>
    </table>{part.table.note&&<figcaption>{part.table.note}</figcaption>}</figure>}
  </section>;
}
export function StoryDetail({item}:{item:CreativeCase}) {
  const group=disciplineOf(item.field);
  const siblings=creativeCases.filter(i=>i.field===item.field);
  const next=siblings[(siblings.findIndex(i=>i.id===item.id)+1)%siblings.length];
  const plates=platesFor(item);
  const compact=item.field==="operations" && item.id!=="just-go";
  return <CasePhotos key={item.id} slug={item.id} total={plates.length} plates={plates}>
    <article className={"studio-shell yc-case ys-story "+item.field+" story-"+item.id+(compact?" compact":"")}>
      <div className="yc-row">
        <nav className="yc-trail" aria-label="作品路径"><a href="/portfolio">作品集</a><span>/</span><a href={fieldHref(item.field)}>{group.label}</a><span>/</span><b>{item.tag.split(" · ").at(-1)}</b></nav>
        <PhotoAction/>
      </div>
      <PhotoHint/>
      <header className="ys-intro">
        <div className="ys-intro-copy">
          <div className="ys-meta">{bookNumber(item.id)&&<b className="wi-book-no">建筑作品 {bookNumber(item.id)}　/　</b>}{item.year&&<>{item.year}　/　</>}{item.tag}</div>
          <h1>{item.id==="just-go"?<>先出发再说<span>这一次邮轮出海</span></>:item.name}</h1>
          <div className="ys-role">{item.role}</div>
          <h2>{item.lead}</h2><p>{item.summary}</p>
          {item.link&&<a className="yc-more" href={item.link[1]} target="_blank" rel="noreferrer">{item.link[0]}</a>}
        </div>
        <Figure p={item.cover}/>
      </header>
      {item.stats&&<dl className="yc-stats">{item.stats.map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      {item.field==="architecture"&&<nav className="wi-series" aria-label="建筑作品顺序">{siblings.map(s=><a key={s.id} aria-current={s===item?"page":undefined} href={path(s)}>{bookNumber(s.id)||"研究"} {s.name.split(" · ")[0]}</a>)}</nav>}
      {item.footnote&&<p className="ys-note">{item.footnote}</p>}
      <PrototypeView items={prototypes[item.id]}/>
      <div className="ys-body">
        <aside><nav aria-label="章节目录">{item.parts.map((part,i)=><a key={i} href={"#part-"+(i+1)}>{part.title}</a>)}</nav></aside>
        <div className="ys-parts">
          {item.parts.map((part,i)=><Chapter key={i} part={part} order={i+1}/>)}
          <PhotoAction bottom/>
        </div>
      </div>
      <nav aria-label="继续阅读" className="yc-end"><a href={fieldHref(item.field)}>返回{group.label}</a><a href={path(next)}><span>下一篇</span>{bookNumber(next.id)&&bookNumber(next.id)+"　"}{next.name}</a></nav>
    </article>
  </CasePhotos>;
}
