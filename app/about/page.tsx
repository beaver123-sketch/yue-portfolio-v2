import type { Metadata } from "next";
import Image from "next/image";
import { Arrow, StudioFrame, StudioLink } from "@/components/studio";
import { ProjectBrand } from "@/components/project-brand";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "关于我",
  description: "张悦，商业化与平台产品经理。曾在小红书、喜马拉雅做内容运营，在 POPPO Live 负责虚拟商品商城、会员激励与订单履约。",
};

const decisions = [
  {
    id: "commerce-insights", name: "商城经营", question: "给新品腾位置，先下架哪些？",
    text: "我把 495 款商品按品类分别排序，给最近 15 天的表现更高权重。首轮筛出的 115 款下架候选，合计只占近 90 天折算金额的 1.5%。",
    link: "查看选品与下架策略",
  },
  {
    id: "honor-orders", name: "平台产品", question: "换人接手，怎么查清订单进度？",
    text: "我按来源拆分了三类订单，再按权益类型展示交付材料。经办人可以更正状态，接手的人也能从日志里查到谁在什么时候改了什么。",
    link: "体验订单管理原型",
  },
  {
    id: "honor-upgrade", name: "会员增长", question: "哪些用户需要升级提醒？",
    text: "7 至 9 月，VIP1–3 占荣誉用户净减少人数的 94.4%。我为 VIP0 用户列出首次升级的目标，为 VIP1–5 用户标明还差多少、下月能保留什么。",
    link: "查看分层激励方案",
  },
];

const experiences = [
  { id: "black-friday", name: "POPPO Live", role: "产品经理", text: "我把黑五促销和充值榜分成两页，买靓号的人能直接看库存，冲榜的人能看到离上榜还差多少。", link: "黑五促销与充值榜" },
  { id: "just-go", name: "小红书", role: "内容运营实习生", text: "参与「先出发再说」邮轮活动，从策划创作话题、招募作者到现场执行，最后结合笔记、作者和搜索数据复盘。", link: "先出发再说" },
  { id: "channel-content", name: "喜马拉雅", role: "内容运营实习生", text: "同一段音频，放在阅读平台和音乐平台，打动听众的理由会变。我跟着渠道数据调整封面、标题和推荐语。", link: "多平台内容分发" },
  { id: "visitor-center", name: "建筑与空间设计", role: "设计训练", text: "在游客中心改造方案里，我把前后两个展厅连成一条环路，让访客穿过展厅后，转个弯就能再看到湖面。", link: "向野而生" },
];

const projects = [
  { id: "awoo-here", name: "猫在呢", text: "给每只猫一间像素小窝，记下体重、疫苗和一起生活的日常。" },
  { id: "zhishi", name: "知时日历", text: "把上海的江景和花期画进日历，用九套水彩插画记录节气的变化。" },
  { id: "beaver", name: "Beaver · 具身智能研究", text: "从饭后收拾餐桌开始，拆解家务步骤，对比 24 款机器人能做到哪一步。" },
];

export default function About() {
  return (
    <StudioFrame active="/about">
      <div className={`studio-shell ${styles.page}`}>
        <header className={styles.hero}>
          <div className={styles.identity}>
            <h1>张悦<span lang="en">Yue Zhang</span></h1>
            <p>产品经理<span>商业化与平台产品</span></p>
          </div>
          <div className={styles.portrait} data-light="portrait">
            <Image src="/about/yue-portrait.webp" alt="张悦在展览空间看展" width={1364} height={2048} unoptimized preload />
          </div>
          <div className={styles.intro}>
            <p>我从建筑设计出发，在喜马拉雅和小红书做过内容运营，后来加入海外直播平台 POPPO Live，负责虚拟商品商城、会员激励和订单后台。</p>
            <p>画建筑平面图时，我习惯沿着访客的路线走一遍。做产品时也一样。比如买一份定制礼物，付完款去哪里看进度？如果想改需求，谁来接手？</p>
            <div className={styles.actions}>
              <StudioLink href="/portfolio" filled>浏览作品集</StudioLink>
              <a href="#experience">了解我的经历 <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="practice">
          <h2 id="practice"><span>01</span>我怎么做产品</h2>
          <div className={styles.columns}>
            {decisions.map(item => (
              <a key={item.id} className={styles.case} href={`/portfolio/${item.id}`}>
                <span className={styles.label}>{item.name}</span>
                <h3>{item.question}</h3>
                <p>{item.text}</p>
                <span className={styles.link}>{item.link} <Arrow /></span>
              </a>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.section} aria-labelledby="path">
          <h2 id="path"><span>02</span>我的经历</h2>
          {experiences.map(item => (
            <a key={item.id} className={styles.row} href={`/portfolio/${item.id}`}>
              <div><h3>{item.name}</h3><span className={styles.label}>{item.role}</span></div>
              <p>{item.text}</p>
              <span className={styles.link}>{item.link} <Arrow /></span>
            </a>
          ))}
        </section>

        <section className={styles.section} aria-labelledby="personal">
          <h2 id="personal"><span>03</span>工作之外</h2>
          <div className={styles.columns}>
            {projects.map(item => (
              <a key={item.id} className={styles.project} href={`/portfolio/${item.id}`}>
                <div className={styles.cover} data-light="cover">
                  {item.id === "zhishi" ?
                    <Image src="/plates/small/season-1.webp" alt="" width={920} height={559} unoptimized /> :
                    <ProjectBrand id={item.id} title={item.name} />}
                </div>
                <h3>{item.name} <Arrow /></h3>
                <p>{item.text}</p>
              </a>
            ))}
          </div>
        </section>
        <div className={styles.end}>
          <StudioLink href="/portfolio" filled>查看完整作品集</StudioLink>
          <StudioLink href="/tools">逛逛工具箱</StudioLink>
        </div>
      </div>
    </StudioFrame>
  );
}
