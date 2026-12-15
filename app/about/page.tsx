import type { Metadata } from "next";
import { StudioFrame, StudioLink } from "@/components/studio";

export const metadata: Metadata = { title: "关于" };

export default function About() {
  return <StudioFrame active="/about">
    <div className="studio-shell studio-about">
      <h1>我是张悦<span className="studio-period">。</span></h1>
      <p className="studio-about-lead">产品经理，关注商业化和平台功能。</p>
      <div className="studio-about-lines">
        <section><h2>产品与运营</h2><p>我的项目集中在海外直播产品的商城、促销活动与平台后台。过去的内容运营经历，也让我习惯从使用者的实际流程出发设计产品。</p></section>
        <section><h2>设计与工具</h2><p>我用原型验证交互，用数据复盘，也会把重复的工作做成工具。建筑与视觉设计的经历让我更关注空间和信息层级。</p></section>
      </div>
      <div className="studio-detail-end"><StudioLink href="/portfolio">浏览作品</StudioLink></div>
    </div>
  </StudioFrame>;
}
