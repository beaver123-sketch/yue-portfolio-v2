import { Orbit } from "@/components/orbit";
import { Arrow, SectionHeading, StudioFrame, StudioLink, ToolCard, WorkList } from "@/components/studio";
import { creativeById, disciplineOf } from "@/lib/creative-cases";
import { findCase } from "@/lib/product-cases";
import { toolsCatalog, works } from "@/lib/studio-content";

export default function Home() {
  const gift = findCase("ai-gift-series")!;
  const creative=(id:string)=>{
    const x=creativeById(id)!;
    return {id,area:disciplineOf(x.field).label,title:x.name,summary:x.lead,year:x.id==="just-go"?"2025":x.year};
  };
  const featured = [
    ...works.filter(work => work.id === "commerce-insights"),
    {id:gift.id, area:"礼物与直播互动", title:gift.name, summary:gift.summary, year:"2026"},
    ...works.filter(work => work.id !== "commerce-insights" && work.category==="产品"),
    creative("just-go"),
    ...works.filter(work => work.category==="独立项目"),
    creative("beaver"),
    creative("moon-odyssey"),
    creative("high-rise"),
  ];
  return <StudioFrame active="/">
    <section className="studio-shell studio-hero" aria-labelledby="studio-title">
      <div className="studio-hero-name">
        <a className="studio-signature" href="/about">张悦 <i lang="en">Yue Zhang</i> <Arrow /></a>
        <h1 id="studio-title">Yue <em>Studio</em><span className="studio-period">.</span></h1>
        <p>产品 <span>·</span> 设计 <span>·</span> AI</p>
        <Orbit />
      </div>
      <div className="studio-hero-actions">
        <a className="studio-cta" href="/portfolio">探索作品 <Arrow /></a>
        <StudioLink href="/tools">工具箱</StudioLink>
      </div>
    </section>
    <div className="studio-shell">
      <section className="studio-works-section">
        <SectionHeading title="Selected Works" href="/portfolio" action="全部作品" />
        <WorkList works={featured} />
      </section>
    </div>
    <section className="studio-tools-section">
      <div className="studio-shell">
        <SectionHeading title="Useful Tools" href="/tools" action="全部工具" />
        <div className="studio-tool-grid">{toolsCatalog.slice(0, 3).map((tool) => <ToolCard key={tool.id} tool={tool} />)}</div>
      </div>
    </section>
    <section className="studio-shell studio-home-about">
      <h2>做产品，也做设计与工具。</h2>
      <StudioLink href="/about">关于我</StudioLink>
    </section>
  </StudioFrame>;
}
