import { Arrow, SectionHeading, StudioFrame, StudioLink, ToolCard } from "@/components/studio";
import { toolsCatalog } from "@/lib/studio-content";
import { catalogue, fieldHrefByName } from "@/lib/work-index";
import styles from "./home.module.css";

const sections: Record<string, [string, string]> = {
  "commerce-insights": ["商城商业化", "商品经营分析、购买体验、节日促销与消费榜单"],
  "ai-gift-series": ["直播互动与礼物", "套系礼物收集、周卡奖励、图鉴与直播对战"],
  "honor-orders": ["会员成长与订单履约", "荣誉等级、充值激励、权益交付与后台管理"],
  "official-pk": ["平台功能与研究", "官方对战、房间广告与语音评论体验"],
  "charge-pack": ["商业化方案探索", "充值套装、会员周卡与座驾权益方案"],
  "operations": ["内容运营与渠道增长", "小红书文旅活动、喜马拉雅内容分发与品牌合作提案"],
  "independent": ["生活应用与研究工具", "猫咪健康记录、节气日历、周末出行与机器人研究"],
  "visual": ["信息设计与交互", "城市公共空间阅读海报与中秋光影秀概念设计"],
  "architecture": ["空间设计与城市研究", "公共建筑改造、住宅设计、景观与街区调研"],
};

function WorkDirectory() {
  const { matched, total } = catalogue("全部", "");
  return <section className="studio-works-section">
    <SectionHeading title="Work Index" href="/portfolio#directory" action={`完整目录 · ${total} 项`} />
    <ul className={styles.directory}>
      {matched.map(field => {
        const rows = field.id === "product"
          ? field.modules.map(m => ({id:m.ids[0], href:"/portfolio#group-"+m.ids[0]}))
          : [{id:field.id, href:fieldHrefByName(field.name)}];
        return <li key={field.id}>
          <h3><a href={fieldHrefByName(field.name)}>{field.name} <small>{field.count} 项</small></a></h3>
          <div>{rows.map(({id, href}) => <a key={id} href={href}>
            <strong>{sections[id][0]}</strong><span>{sections[id][1]}</span><Arrow/>
          </a>)}</div>
        </li>;
      })}
    </ul>
  </section>;
}

export default function Home() {
  return <StudioFrame active="/">
    <section className="studio-shell studio-hero" aria-labelledby="studio-title">
      <div className="studio-hero-name">
        <a className="studio-signature" href="/about">张悦 · 产品经理 <Arrow /></a>
        <h1 id="studio-title" lang="en">Yue <em>Studio</em><span className="studio-period">.</span></h1>
        <p>海外直播商业化与平台产品</p>
      </div>
      <div className="studio-hero-actions">
        <a className="studio-cta" href="/portfolio">探索作品 <Arrow /></a>
        <StudioLink href="/tools">工具箱</StudioLink>
      </div>
    </section>
    <div className="studio-shell"><WorkDirectory /></div>
    <section className="studio-tools-section">
      <div className="studio-shell">
        <SectionHeading title="Useful Tools" href="/tools" action="全部工具" />
        <div className="studio-tool-grid">{toolsCatalog.slice(0, 3).map((tool) => <ToolCard key={tool.id} tool={tool} />)}</div>
      </div>
    </section>
    <section className="studio-shell studio-home-about">
      <SectionHeading title="About Me" href="/about" action="了解我的经历" />
    </section>
  </StudioFrame>;
}
