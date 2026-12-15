import type { Metadata } from "next";
import { SiteShell } from "@/components/beaver/site-shell";
import "./beaver.css";

export const metadata: Metadata = {
  title: { absolute:"Beaver | 以人为本的具身智能机器人产品研究与设计", template: "%s" },
  description:"研究家用机器人如何适应家庭生活空间，浏览行业资料、竞品地图与产品设计思考。",
};
export default function BeaverLayout({children}:{children:React.ReactNode}) {
  return <div className="beaver-app"><SiteShell>{children}</SiteShell></div>;
}
