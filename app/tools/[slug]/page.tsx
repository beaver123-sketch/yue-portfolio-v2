import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Arrow, StudioFrame, StudioLink } from "@/components/studio";
import { toolsCatalog } from "@/lib/studio-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return toolsCatalog.map(({ id }) => ({ slug: id })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: toolsCatalog.find(({ id }) => id === slug)?.title ?? "工具箱" };
}

export default async function ToolDetail({ params }: Props) {
  const { slug } = await params;
  const tool = toolsCatalog.find(({ id }) => id === slug);
  if (!tool) notFound();

  return <StudioFrame active="/tools">
    <article className="studio-shell studio-detail">
      <a className="studio-text-link" href="/tools"><ArrowLeft size={15} aria-hidden="true" />返回工具箱</a>
      <header className="studio-detail-head">
        <div className="studio-detail-meta">{tool.area}</div>
        <h1>{tool.title}<span className="studio-period" aria-hidden="true">.</span></h1>
        <p>{tool.description}</p>
        <div className="studio-detail-actions">
          <a className="studio-cta" href={tool.work.url} target="_blank" rel="noreferrer">打开工具 <Arrow /></a>
          <StudioLink href={"/portfolio/" + tool.work.id}>关联作品</StudioLink>
        </div>
        <p className="studio-detail-note">{tool.work.format}</p>
      </header>
    </article>
  </StudioFrame>;
}
