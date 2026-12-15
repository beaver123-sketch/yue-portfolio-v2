import type { Metadata } from "next";
import { StudioFrame, StudioLink } from "@/components/studio";
import Image from "next/image";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "关于",
  description: "张悦，拥有建筑设计、内容运营与互联网产品经历的产品经理，关注商业化增长、平台产品与 AI 应用。",
};

const experience = [
  { name: "海外直播 · POPPO Live", role: "产品经理", text: "负责海外直播产品的虚拟商品商城、会员与荣誉体系、商业化活动及平台后台。参与从业务问题识别、数据分析、产品方案与原型设计，到研发协作、上线验收及效果复盘的完整过程。" },
  { name: "小红书", role: "活动运营实习", text: "参与内容与活动运营，包括旅行主题活动「先出发再说·邮轮出海」的方案策划、执行与复盘。关注用户参与动机、内容传播以及活动如何形成持续的用户反馈。" },
  { name: "喜马拉雅", role: "运营实习", text: "参与渠道与内容运营，接触用户触达、内容分发和增长相关工作，积累从运营场景理解用户需求的经验。" },
  { name: "建筑与空间设计", role: "设计与研究背景", text: "从建筑、景观与城市空间研究出发，逐渐将对人的行为、空间组织和信息层级的关注延伸到数字产品。设计训练也让我习惯用图面、结构和原型表达复杂问题。" },
];

const capabilities = [
  { title: "商业化与增长", text: "虚拟商品交易、会员权益、充值激励、节日营销、商品生命周期管理。结合销量、消费结构和用户分层识别增长机会。" },
  { title: "平台与业务系统", text: "后台配置、订单履约、多角色协作、状态流转、权限与异常处理。将复杂业务拆解为可执行、可追踪的流程。" },
  { title: "产品设计与交付", text: "需求分析、竞品研究、信息架构、交互原型、PRD、评审及验收。重视需求边界和方案的实际可落地性。" },
  { title: "数据分析与工具化", text: "使用 Excel、SQL 等工具分析业务数据，将重复的分析、配置与管理工作整理成可复用的流程、看板和工具。" },
];

const selected = [
  { title: "商城经营与增长策略", description: "从商品销售、支付结构到上新与下架，构建持续经营的分析框架。", href: "/portfolio/commerce-insights" },
  { title: "黑五促销与充值榜", description: "串联商品促销、充值激励、排行榜和奖励领取，覆盖完整活动周期。", href: "/portfolio/black-friday" },
  { title: "荣誉订单履约与后台管理", description: "梳理多角色订单处理、状态流转和操作日志，让权益交付更清晰。", href: "/portfolio/honor-orders" },
  { title: "荣誉等级冲级激励", description: "基于用户等级与充值进度设计分层激励，连接即时升级与次月留存。", href: "/portfolio/honor-upgrade" },
];

const personal = [
  { title: "Beaver · 具身智能研究", description: "持续研究人形机器人、具身智能模型和产业生态，尝试从产品、技术与应用场景理解新一代智能终端。", href: "/portfolio/beaver" },
  { title: "猫在呢", description: "从养猫日常出发，探索融合宠物记录、健康档案与轻量互动的移动端应用。", href: "/portfolio/awoo-here" },
  { title: "知时日历", description: "把日历信息、节气与日常时间管理整理成易于使用的个人工具。", href: "/portfolio/zhishi" },
];

const grid = { display: "grid", gap: "24px" };
const cards = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "24px 32px" };

export default function About() {
  return <StudioFrame active="/about">
    <div className="studio-shell studio-about">
      <div className={styles.hero}>
        <div className={styles.intro}>
          <h1>我是张悦<span className="studio-period">。</span></h1>
          <p className="studio-about-lead">产品经理 / 独立创作者</p>
          <div style={{ maxWidth: 780, marginTop: 24, display: "grid", gap: 14 }}>
            <p style={{ fontSize: "clamp(16px, 1.6vw, 20px)", lineHeight: 1.85 }}>从建筑设计到内容运营，再到互联网产品，我一直在探索同一个问题：如何理解人的真实需求，并把复杂的问题变成清晰、可用的产品。</p>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "#5e625a" }}>商业化增长 · 平台产品 · 用户体验 · AI 与独立应用</p>
            <div className="studio-detail-actions" style={{ marginTop: 8 }}>
              <StudioLink href="/portfolio" filled>浏览代表作品</StudioLink>
              <StudioLink href="/tools">探索工具箱</StudioLink>
            </div>
          </div>
        </div>
        <figure className={styles.portrait}>
          <Image src="/about/yue-portrait.webp" alt="张悦在展览空间参观时的照片" width={1364} height={2048} unoptimized priority sizes="(max-width: 720px) 320px, 350px" />
        </figure>
      </div>
      <div className="studio-about-lines">
        <section>
          <h2>01 / 关于我</h2>
          <div style={{ ...grid, gap: 14 }}>
            <p>我拥有建筑与视觉设计、内容运营以及互联网产品的跨领域经历。曾在小红书和喜马拉雅参与运营工作，之后进入海外直播行业，从用户体验、商业化经营与平台能力三个维度开展产品工作。</p>
            <p>我喜欢从实际业务出发理解问题，而不仅仅是设计一个页面。我会关注功能为什么存在、用户为什么使用、业务如何运转，以及上线后能否产生预期的变化。</p>
          </div>
        </section>
        <section>
          <h2>02 / 经历与背景</h2>
          <div style={{ ...grid, gap: 26 }}>
            {experience.map(item => <div className="studio-decisions" key={item.name} style={{ gap: 4 }}>
              <h3>{item.name}</h3>
              <span style={{ color: "#5e625a", fontSize: 13 }}>{item.role}</span>
              <p>{item.text}</p>
            </div>)}
          </div>
        </section>
        <section>
          <h2>03 / 核心能力</h2>
          <div style={cards}>
            {capabilities.map(item => <div className="studio-decisions" key={item.title} style={{ gap: 4 }}>
              <h3>{item.title}</h3><p>{item.text}</p>
            </div>)}
          </div>
        </section>
        <section>
          <h2>04 / 代表产品项目</h2>
          <div style={cards}>
            {selected.map(item => <div key={item.href} style={{ ...grid, gap: 7, alignContent: "start" }}>
              <StudioLink href={item.href}>{item.title}</StudioLink>
              <p>{item.description}</p>
            </div>)}
          </div>
        </section>
        <section>
          <h2>05 / 我的工作方式</h2>
          <div style={grid}>
            <div className="studio-decisions" style={{ gap: 4 }}><h3>先定义问题，再设计方案</h3><p>梳理用户、场景、业务目标与现有约束，判断哪些问题值得解决，避免为了增加功能而增加功能。</p></div>
            <div className="studio-decisions" style={{ gap: 4 }}><h3>用原型让想法变得具体</h3><p>通过流程图、交互原型和可体验的页面验证方案，同时考虑前后台、状态边界与异常场景。</p></div>
            <div className="studio-decisions" style={{ gap: 4 }}><h3>用数据和反馈持续迭代</h3><p>在上线后重新审视使用情况与业务表现，区分短期结果和长期价值，将可复用的经验沉淀为工具和方法。</p></div>
          </div>
        </section>
        <section>
          <h2>06 / 工作之外</h2>
          <div style={grid}>
            <p>我也喜欢把生活里的观察做成小产品，或通过独立研究理解一个新领域。Yue Studio 不只是作品集，也是记录这些探索、持续积累个人作品的空间。</p>
            {personal.map(item => <div key={item.href} style={{ ...grid, gap: 7 }}>
              <StudioLink href={item.href}>{item.title}</StudioLink><p>{item.description}</p>
            </div>)}
          </div>
        </section>
        <section>
          <h2>07 / 现在与未来</h2>
          <div style={{ ...grid, gap: 14 }}>
            <p>现阶段，我希望继续深入商业化与平台型产品，承担更完整的产品规划与交付工作。同时，我对 AI 应用、具身智能和人与智能设备的交互保持长期兴趣，也在通过独立项目积累相关的实践与理解。</p>
            <p>对我而言，产品既是一种解决问题的方式，也是一种观察世界、表达想法并创造实际价值的方式。</p>
          </div>
        </section>
      </div>
      <div className="studio-detail-end studio-detail-actions">
        <StudioLink href="/portfolio" filled>查看完整作品集</StudioLink>
        <StudioLink href="/tools">浏览我的工具</StudioLink>
      </div>
    </div>
  </StudioFrame>;
}
