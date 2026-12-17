import { PrivacyLink } from "./visit-marker";
import { StudioMotion } from "./studio-motion";
import { ArrowUp, ArrowUpRight, Search } from "lucide-react";
import { oldStudio, type Tool, type Work } from "@/lib/studio-content";

const pages = [
  { label: "Home", path: "/" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Tools", path: "/tools" },
  { label: "About", path: "/about" },
];

export function Arrow() {
  return <ArrowUpRight className="studio-arrow" size={17} strokeWidth={1.5} aria-hidden="true" />;
}

function Wordmark() {
  return <a href="/" className="studio-wordmark" aria-label="Yue Studio 首页">Yue Studio<span>.</span></a>;
}

function StudioNav({ active, className }: { active: string; className: string }) {
  return <nav className={className} aria-label="主导航">
    {pages.map(({ label, path }) => <a key={path} href={path} aria-current={active === path ? "page" : undefined}>{label}</a>)}
  </nav>;
}

function StudioHeader({ active }: { active: string }) {
  return <header className="studio-header studio-shell">
    <div className="studio-brand">
      <Wordmark />
      <a className="studio-back" href="#top" aria-label="回到顶部">
        <ArrowUp size={19} strokeWidth={1.6} aria-hidden="true" />
      </a>
    </div>
    <StudioNav className="studio-desktop-nav" active={active} />
    <div className="studio-header-actions">
      <a href="/workspace" className="studio-workspace-link" aria-current={active === "/workspace" ? "page" : undefined}>Workspace <Arrow /></a>
      <details className="studio-mobile-menu">
        <summary aria-label="导航菜单"><span /><span /></summary>
        <StudioNav className="studio-mobile-nav" active={active} />
      </details>
    </div>
  </header>;
}

function StudioFooter() {
  return <footer className="studio-footer studio-shell">
    <Wordmark />
    <nav aria-label="页尾导航">
      {pages.slice(1).map(({ label, path }) => <a key={path} href={path}>{label}</a>)}
      <a href={oldStudio} target="_blank" rel="noreferrer">旧版作品集 <Arrow /></a>
      <PrivacyLink />
    </nav>
    <span>© {new Date().getFullYear()} Yue Studio</span>
  </footer>;
}

export function StudioFrame({ active, children }: { active: string; children: React.ReactNode }) {
  return <>
    <a href="#main" className="skip-link">跳到正文</a>
    <div className="studio-mast">
      <div className="studio-bar"><StudioHeader active={active} /></div>
    </div>
    <StudioMotion />
    <main id="main" tabIndex={-1}>{children}</main>
    <StudioFooter />
  </>;
}

export function StudioLink({ href, children, filled = false }: { href: string; children: React.ReactNode; filled?: boolean }) {
  return <a href={href} className={filled ? "studio-cta" : "studio-text-link"}>{children}<Arrow /></a>;
}

function DisplayTitle({ title }: { title: string }) {
  const words = title.split(" ");
  if (words.length === 2) return <>{words[0]} <em>{words[1]}</em></>;
  return title === "Tools" ? <em>{title}</em> : <>{title}</>;
}

export function SectionHeading({ title, href, action }: { title: string; href: string; action: string }) {
  return <div className="studio-section-heading">
    <h2><DisplayTitle title={title}/><span className="studio-period" aria-hidden="true">.</span></h2>
    <StudioLink href={href}>{action}</StudioLink>
  </div>;
}

export function WorkList({ works }: { works: readonly Pick<Work, "id" | "area" | "year" | "title" | "summary">[] }) {
  return <ul className="studio-projects">
    {works.map((work) => <li key={work.id}>
      <a className="studio-project-row" href={"/portfolio/" + work.id}>
        <div className="studio-project-title"><strong>{work.title}</strong><span>{work.summary}</span></div>
        <span className="studio-project-area">{work.area}</span>
        <span className="studio-project-year">{work.year}</span>
        <Arrow />
      </a>
    </li>)}
  </ul>;
}

export function ToolCard({ tool }: { tool: Tool }) {
  return <a className="studio-tool-card" href={"/tools/" + tool.id}>
    <div className="studio-tool-top"><span>{tool.area}</span><Arrow /></div>
    <div className="studio-tool-body"><h3>{tool.title}</h3><p>{tool.description}</p></div>
    <div className="studio-tool-footer">查看工具</div>
  </a>;
}

export function ListingHeader({ title, label }: { title: string; label: string }) {
  return <header className="studio-listing-header">
    <h1><DisplayTitle title={title}/><span className="studio-period" aria-hidden="true">.</span></h1><p>{label}</p>
  </header>;
}

export type CatalogParams = Promise<{ category?: string | string[]; q?: string | string[] }>;

export async function catalogSelection<T extends string>(searchParams: CatalogParams, categories: readonly T[]) {
  const { category, q } = await searchParams;
  return { category: categories.find((item) => item === category) ?? categories[0],
    query: typeof q === "string" ? q.trim().slice(0, 100) : "" };
}

function catalogHref(path: string, category: string, query: string) {
  const params = new URLSearchParams();
  if (category !== "全部") params.set("category", category);
  if (query) params.set("q", query);
  const search = params.toString();
  return search ? path + "?" + search : path;
}

export function CatalogControls({ path, categories, category, query, searchLabel }: {
  path: string; categories: readonly string[]; category: string; query: string; searchLabel: string;
}) {
  return <div className="studio-controls">
    <nav className="studio-filters" aria-label="分类筛选">
      {categories.map((item) => <a key={item} href={catalogHref(path, item, query)} aria-current={category === item ? "true" : undefined}>{item}</a>)}
    </nav>
    <form className="studio-search" action={path} method="get" role="search">
      {category !== "全部" && <input type="hidden" name="category" value={category} />}
      <input name="q" type="search" maxLength={100} defaultValue={query} placeholder={searchLabel} aria-label={searchLabel} />
      <button type="submit" aria-label="搜索"><Search size={16} strokeWidth={1.5} aria-hidden="true" /></button>
    </form>
  </div>;
}

export function CatalogEmpty({ path, query, label }: { path: string; query: string; label: string }) {
  return <div className="studio-empty">
    <p>{query ? "没有找到匹配的" + label + "。" : "该分类暂无已整理的" + label + "。"}</p>
    <StudioLink href={path}>查看全部{label}</StudioLink>
  </div>;
}
