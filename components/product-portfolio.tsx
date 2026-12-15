import { PrototypeView } from "@/components/prototype-view";
import { prototypes } from "@/lib/prototypes";
import { Search, ShoppingBag, Gift, ChartNoAxesCombined, PanelsTopLeft, LayoutGrid, Layers, Sparkles, AppWindow, Shapes, CalendarDays, Users, Tickets, MessageSquare, CarFront, PackagePlus, Timer, BookOpen, Gamepad2, Bell, Shuffle, Image as Picture, PartyPopper, Gem, Percent, type LucideIcon } from "lucide-react";
import { groups, collections, findProjects, inGroup, levels, slotsFor, type Collection, type ProductCase } from "@/lib/product-cases";
import { works } from "@/lib/studio-content";
import { CaseExhibit } from "@/components/case-exhibits";
import { CasePhotos, PhotoSlot, PhotoAction, PhotoHint } from "@/components/case-photos";
import { CollectionArt } from "@/components/portfolio-art";

const symbols: Record<string,LucideIcon> = {
  "commerce-insights": ChartNoAxesCombined, "black-friday": Tickets, "mall-admin": PanelsTopLeft,
  "party-background": Sparkles, "recommended-sets": Layers, "rare-collection": CalendarDays, "mall-ranking": Users,
  "mall-home": LayoutGrid, "profile-themes": AppWindow, "purchase-receipt": MessageSquare, "product-tiers": Shapes,
  "new-year-store": CalendarDays, "ride-recharge": CarFront, "ride-sharing": PackagePlus, "weekly-vip": Tickets, "monthly-brand-officer": Users,
  "ai-gift-series": Sparkles, "gift-weekly-card": CalendarDays, "gift-album": BookOpen, "gift-gallery": LayoutGrid, "pk-gifts": Gamepad2,
  "gift-backpack": Bell, "blind-box": Shuffle, "fireworks": PartyPopper, "personalized-gifts": Picture,
  "exclusive-gifts": Gem, "limited-gifts": Timer, "gift-reward-model": Percent
};
const link = (id:string) => "/portfolio/"+id;

function Icon({ item }: {item:ProductCase}) {
  const Mark = symbols[item.id] ?? (item.group === "mall" ? ShoppingBag : Gift);
  return <Mark aria-hidden size={19} strokeWidth={1.65} />;
}

export function ProductShelves() {
  return <div className="yc-shelves">
    {groups.map(group => {
      const items = inGroup(group.slug);
      return <section className={"yc-shelf "+group.slug} aria-label={group.name+"作品"} key={group.slug}>
        <a className="yc-door" href={link(group.slug)}>
          <div><span className="yc-overline">{group.english}</span><h2>{group.name}</h2>
            <p>{group.caption}</p><span className="yc-more">查看全部 {items.length} 个项目</span>
          </div>
          <CollectionArt group={group.slug}/>
        </a>
        <ul className="yc-picks">{items.slice(0,3).map(item =>
          <li key={item.id}><a href={link(item.id)}><Icon item={item}/><b>{item.name}</b><span>{item.area}</span></a></li>)}
        </ul>
      </section>;
    })}
  </div>;
}

export function SearchResults({list}:{list:ProductCase[]}) {
  return <>{groups.map(group=>{
    const matches=list.filter(item => item.group===group.slug);
    return matches.length ? <section className={"yc-results "+group.slug} key={group.slug}>
      <div className="yc-row"><h2>{group.name} <small>{matches.length}</small></h2><a href={link(group.slug)}>查看全部{group.name}项目</a></div>
      <CaseList list={matches}/>
    </section> : null;
  })}</>;
}

function CaseList({ list }: {list:ProductCase[]}) {
  return <ul className="yc-list">{list.map(item =>
    <li key={item.id}><a href={link(item.id)}>
      <div className="yc-line-title"><Icon item={item}/><h3>{item.name}</h3>{prototypes[item.id]&&<b className="wi-demo">原型</b>}<span>{item.area}</span></div>
      <p>{item.summary}</p>
    </a></li>)}
  </ul>;
}

function CaseLead({ item }: {item:ProductCase}) {
  return <a href={link(item.id)} className="yc-lead">
    <div className="yc-lead-content">
      <span className="yc-overline">{item.area}</span><h3>{item.name}</h3><p>{item.summary}</p>
      <span className="yc-more">阅读完整案例</span>
    </div>
    {item.group==="mall" ? <div className="yc-mini-chart">
      <b>11 月首周 · 商城表现</b>
      <div><span>商品销量</span><i style={{width:"100%"}}/><strong>+30.0%</strong></div>
      <div><span>金币消费</span><i style={{width:"51.13%"}}/><strong>+15.34%</strong></div>
      <small>11 月 1–7 日与 10 月 25–31 日对比</small>
    </div> : <div className="yc-mini-chart">
      <b>海岛奇遇 · 点亮人数</b>
      <div><span>点亮 3 款</span><i style={{width:"74%"}}/><strong>563 人</strong></div>
      <div><span>点亮 5 款</span><i style={{width:"2.5%"}}/><strong>19 人</strong></div>
      <small>不同点亮档位的人数对比</small>
    </div>}
  </a>;
}

export function CollectionPage({ group, query }: { group:Collection; query:string }) {
  const details = collections[group];
  const list = inGroup(group);
  const filtered = findProjects(list,query);
  return <div className={"studio-shell yc-collection "+group}>
    <nav aria-label="作品路径" className="yc-trail"><a href="/portfolio">作品集</a><span>/</span><a href="/portfolio?category=产品">产品</a><span>/</span><b>{details.name}</b></nav>
    <header className="yc-collection-head"><div><h1>{details.name}<span>{details.english}</span></h1><p>{details.description}</p></div>
      <CollectionArt group={group}/>
    </header>
    <div className="yc-row yc-controls">
      <nav className="yc-switch" aria-label="产品分区">
        {groups.map(g=><a key={g.slug} href={link(g.slug)} aria-current={group===g.slug ? "page" : undefined}>{g.name} <span>{inGroup(g.slug).length}</span></a>)}
      </nav>
      <form className="studio-search" action={link(group)} role="search">
        <input name="q" type="search" placeholder={"搜索"+details.name+"项目"} aria-label={"搜索"+details.name+"项目"} defaultValue={query} maxLength={100}/>
        <button type="submit" aria-label="搜索"><Search size={17}/></button>
      </form>
    </div>
    {query && <div className="yc-row yc-query"><span>“{query}” 匹配到 {filtered.length} 个项目</span><a href={link(group)}>清空搜索</a></div>}
    {levels.map(level => {
      const entries = filtered.filter(item => item.level===level);
      if (!entries.length) return null;
      const lead = !query && level===levels[0];
      return <section className="yc-block" key={level}>
        <h2>{level}<small>{entries.length}</small></h2>
        {lead && <CaseLead item={entries[0]}/>}
        <CaseList list={entries.slice(lead?1:0)}/>
      </section>;
    })}
    {!filtered.length && <p className="yc-empty">试试其他关键词，或清空搜索查看全部{details.name}项目。</p>}
    <div className="yc-end"><a href="/portfolio">返回作品集</a><a href={link(group==="mall"?"gifts":"mall")}>浏览{group==="mall"?"礼物":"商城"}项目</a></div>
  </div>;
}

export function ProductDetail({item}:{item:ProductCase}) {
  const group = collections[item.group];
  const project=works.find(work=>work.id===item.id);
  const siblings=inGroup(item.group);
  const next=siblings[(siblings.findIndex(other=>other.id===item.id)+1)%siblings.length];
  const slots=slotsFor(item);
  const report=item.id==="commerce-insights";
  return <CasePhotos key={item.id} slug={item.id} total={slots.length} plates={slots.map(([id,label])=>({id,label}))}>
    <article className={"studio-shell yc-case "+item.group}>
      <div className="yc-row">
        <nav aria-label="作品路径" className="yc-trail">
          <a href="/portfolio">作品集</a><span>/</span><a href="/portfolio?category=产品">产品</a><span>/</span><a href={link(group.slug)}>{group.name}</a><span>/</span><b>{item.level}</b>
        </nav><PhotoAction/>
      </div>
      <PhotoHint/>
      <header className="yc-title">
        <div className="yc-title-meta"><Icon item={item}/>{group.name} · {item.area}</div>
        <h1>{item.name}</h1><p>{item.summary}</p>
        {project && <a className="yc-more" href={project.url} target="_blank" rel="noreferrer">
          {item.id==="commerce-insights"?"查看数据分析后台":"体验黑五交互原型"}</a>}
      </header>
      {item.stats && <dl className="yc-stats">{item.stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      {!report&&<PrototypeView items={prototypes[item.id]}/>}
      <PhotoSlot slot="cover" label={item.cover}/>
      <div className="yc-body">
        <aside><nav aria-label="案例章节">
          <b>案例目录</b>
          {item.chapters.map((chapter, index)=><a href={"#part-"+(index+1)} key={chapter.heading}>{chapter.heading}</a>)}
          <a href="#takeaway">{item.closing[0]}</a>
          {report&&<a href="#prototype">经营月报与工具</a>}
        </nav></aside>
        <div className="yc-reading">
          {item.chapters.map((section, index) => {
            const [slot,label] = slots[index+1];
            return <section id={slot} key={slot}>
              <h2>{section.heading}</h2><p>{section.copy}</p>
              {section.exhibit && <CaseExhibit type={section.exhibit}/>}
              <PhotoSlot slot={slot} label={label}/>
            </section>;
          })}
          <section className="yc-conclusion" id="takeaway"><h2>{item.closing[0]}</h2><p>{item.closing[1]}</p></section>
          <PhotoAction bottom/>
        </div>
      </div>
      {report&&<PrototypeView items={prototypes[item.id]}/>}
      <div className="yc-end"><a href={link(group.slug)}>返回{group.name}项目</a><a href={link(next.id)}><span>下一篇</span>{next.name}</a></div>
    </article>
  </CasePhotos>;
}
