import { VisitMarker } from "@/components/visit-marker";
import type { Metadata } from "next";
import "./globals.css";
import "./studio.css";
import "./portfolio.css";
import "./creative.css";
import "./work-index.css";
import "./finish.css";

export const metadata: Metadata = {
  title: { default: "Yue Studio", template: "%s · Yue Studio" },
  description: "张悦的产品作品集、工具箱和私人工作台。",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN" data-scroll-behavior="smooth"><body>{children}<VisitMarker/></body></html>;
}
