import type { Metadata } from "next";
import Image from "next/image";
import { Arrow, StudioFrame, StudioLink } from "@/components/studio";
import { CalendarDays, Bot } from "lucide-react";
import { fieldHrefByName } from "@/lib/work-index";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "关于我",
  description: "张悦，商业化与平台产品经理。曾负责海外直播 App 的虚拟商品交易、会员成长、礼物互动和订单履约，也在小红书与喜马拉雅参与过内容运营和渠道增长。",
};

const strengths = [
  {
    name: "经营分析", title: "读懂增长来自哪里",
    text: "我会把销量和实际支付金额放在一起看，再按品类、价格和支付方式拆开。弄清用户买得更多，还是花得更多，才能决定下一轮该调整选品、定价还是展示位置。",
  },
  {
    name: "交互设计", title: "让用户看懂每次选择",
    text: "我会在原型里走完一次操作，检查用户做决定之前能看到什么，确认之后会发生什么。如果中途退出、支付失败或奖励过期，也要让用户知道下一步能做什么。",
  },
  {
    name: "平台设计", title: "把多方协作写进规则",
    text: "同一笔业务，用户关心结果，运营要能处理，客服需要查证。我会把不同角色放进一张流程图，逐步核对谁能操作、状态如何变化、出错后谁能修正。",
  },
];

const experiences = [
  {
    name: "海外直播 App", role: "产品经理", category: "产品",
    areas: [
      ["虚拟商品商城", "负责商品分级、套装定价、动态派对背景和定制座驾续费。结合月度销售表现规划上新与下架，设计消费榜单和节日促销活动。"],
      ["荣誉成长与会员", "分析不同等级用户的充值和留存，设计首次升级、月内冲级与次月保级路径，明确充值差额、权益生效时间和会员身份展示规则。"],
      ["订单履约", "将用户申请、海外员工录入和区域录入纳入同一套后台，覆盖账号解封、广告投放、定制礼物和定制座驾，支持任务录入、进度通知与操作追溯。"],
      ["直播礼物", "参与 AI 套系礼物、礼物图鉴、周卡和 PK 互动设计。对比不同档位的点亮人数、图鉴完成情况和连续领奖率，评估参与门槛。"],
      ["运营后台", "拆分商品与素材的管理规则，设计资源关联和上架校验，推进广告上下线、多语言配置及订单查询等功能迭代。"],
    ],
  },
  {
    name: "小红书", role: "城市生活组 · 内容运营实习生", category: "运营",
    areas: [
      ["文旅活动", "参与「先出发再说」邮轮活动和「红薯旅行体验官」，对接目的地资源，策划创作话题、邀约作者并跟进现场执行。"],
      ["节点运营", "围绕「国庆划得来逛吃」整理假期热点，参与路线策划和活动页配置，负责话题运营，结合笔记阅读和地点搜索复盘活动表现。"],
    ],
  },
  {
    name: "喜马拉雅", role: "用户增长组 · 内容运营实习生", category: "运营",
    areas: [
      ["内容分发", "对接京东读书、华为阅读和 OPPO 音乐等合作渠道，协调推荐资源，根据阅读和听歌场景调整音频封面、标题与推荐语。"],
      ["渠道增长", "分渠道整理应用商店搜索广告、换量与预装数据，跟进素材投放，对比用户转化和后续留存。"],
    ],
  },
  {
    name: "建筑与空间设计", role: "建筑学 · 设计与研究", category: "建筑与空间",
    areas: [
      ["空间设计", "在既有建筑改造、装配式住宅和花园设计中，通过平面、剖面和模型推敲空间布局、采光与动线。"],
      ["公共空间研究", "以创意市集为研究对象，观察人们在街区里如何行走、停留和交流，研究数字媒介对公共空间使用的影响。"],
    ],
  },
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
            <p>我曾在海外直播 App 担任产品经理，负责虚拟商品商城、会员成长和礼物互动。我既设计用户购买装扮、充值升级和赠送礼物的流程，也为运营团队搭建商品管理和订单履约后台。</p>
            <p>我学的是建筑设计，后来在喜马拉雅和小红书做内容运营。做活动时，我会追踪用户从看到一篇笔记到主动搜索目的地的过程。转做产品后，我把这种观察延伸到交易流程，用数据定位问题，做原型验证方案，再跟进开发、验收和上线复盘。</p>
            <div className={styles.actions}>
              <StudioLink href="/portfolio" filled>浏览作品集</StudioLink>
              <a href="#experience">了解我的经历 <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="practice">
          <h2 id="practice"><span>01</span>我怎么做产品</h2>
          <div className={styles.columns}>
            {strengths.map(item => (
              <div key={item.name} className={styles.case}>
                <span className={styles.label}>{item.name}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.section} aria-labelledby="path">
          <h2 id="path"><span>02</span>我的经历</h2>
          {experiences.map(item => (
            <a key={item.name} className={styles.row} href={fieldHrefByName(item.category)}>
              <div><h3>{item.name}</h3><span className={styles.label}>{item.role}</span></div>
              <div className={styles.areas}>
                {item.areas.map(([area, text]) => <p key={area}><strong>{area}</strong>{text}</p>)}
              </div>
              <span className={styles.link}>查看{item.category}作品 <Arrow /></span>
            </a>
          ))}
        </section>

        <section className={styles.section} aria-labelledby="personal">
          <h2 id="personal"><span>03</span>工作之外</h2>
          <div className={styles.columns}>
            {projects.map(item => (
              <a key={item.id} className={styles.project} href={`/portfolio/${item.id}`}>
                <div className={styles.cover} data-light="cover" aria-hidden="true">
                  {item.id === "awoo-here" ? <Image src="/plates/awoo-mark.svg" alt="" width={48} height={48} unoptimized />
                    : item.id === "zhishi" ? <CalendarDays /> : <Bot />}
                  <b>{item.name.split(" · ")[0]}</b>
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
