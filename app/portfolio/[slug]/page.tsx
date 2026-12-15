import { PrototypeView } from "@/components/prototype-view";
import { prototypes } from "@/lib/prototypes";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Arrow, StudioFrame, StudioLink } from "@/components/studio";
import { works } from "@/lib/studio-content";

import { findCase, groups, productCases } from "@/lib/product-cases";
import { CollectionPage, ProductDetail } from "@/components/product-portfolio";

import { creativeById, creativeCases } from "@/lib/creative-cases";
import { StoryDetail } from "@/components/creative-portfolio";
import { CasePhotos, PhotoAction, PhotoHint, PhotoSlot } from "@/components/case-photos";
import { extraPlates } from "@/lib/photo-registry";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{q?:string|string[]}> };

export function generateStaticParams() { return Array.from(new Set([...works.map(w=>w.id), ...productCases.map(w=>w.id), ...creativeCases.map(w=>w.id), ...groups.map(g=>g.slug)]), slug=>({slug})); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const group = groups.find(g=>g.slug===slug);
  const item = findCase(slug);
  if (group) return { title: group.name + "项目", description: group.description };
  if (item) return { title: item.name, description: item.summary };
  const story=creativeById(slug);
  if(story) return { title: story.name, description: story.summary };
  return { title: works.find(({ id }) => id === slug)?.title ?? "作品集" };
}

export default async function WorkDetail({ params, searchParams }: Props) {
  const { slug } = await params;
  const group = groups.find(g=>g.slug===slug);
  if (group) {
    const { q } = await searchParams;
    return <StudioFrame active="/portfolio"><CollectionPage group={group.slug} query={typeof q==="string"?q.trim().slice(0,100):""}/></StudioFrame>;
  }
  const item = findCase(slug);
  if (item) return <StudioFrame active="/portfolio"><ProductDetail item={item}/></StudioFrame>;
  const story=creativeById(slug);
  if(story) return <StudioFrame active="/portfolio"><StoryDetail item={story}/></StudioFrame>;
  const work = works.find(({ id }) => id === slug);
  if (!work) notFound();
  const plates=extraPlates[slug]??[];

  return <StudioFrame active="/portfolio">
    <CasePhotos key={slug} slug={slug} total={plates.length} plates={plates}>
    <article className="studio-shell studio-detail yc-case mall">
      <div className="yc-row">
      <nav className="yc-trail" aria-label="作品路径"><a href="/portfolio"><ArrowLeft size={15} aria-hidden="true" /> 作品集</a><span>/</span><a href={"/portfolio?category="+encodeURIComponent(work.category)}>{work.category}</a><span>/</span><b>{work.area}</b></nav><PhotoAction/>
      </div><PhotoHint/>
      <header className="studio-detail-head">
        <div className="studio-detail-meta"><span>{work.area}</span><span>{work.year}</span></div>
        <h1>{work.title}<span className="studio-period" aria-hidden="true">.</span></h1>
        <p>{work.summary}</p>
        <a className="studio-cta" href={work.url} target="_blank" rel="noreferrer">打开项目 <Arrow /></a>
        <p className="studio-detail-note">{work.format}</p>
      </header>
      <PrototypeView items={prototypes[slug]}/>
      {plates[0]&&<PhotoSlot slot="cover" label={plates[0].label}/>}
      <section className="studio-detail-section"><h2>项目概述</h2><p>{work.context}</p></section>
      <section className="studio-detail-section"><h2>方案设计</h2><div className="studio-decisions">
        {work.decisions.map(({ title, text }) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
      </div></section>
      {plates.slice(1).map(pic=><PhotoSlot key={pic.id} slot={pic.id} label={pic.label}/>)}
      <div className="studio-detail-end"><StudioLink href="/portfolio">查看其他作品</StudioLink></div>
    </article></CasePhotos>
  </StudioFrame>;
}
