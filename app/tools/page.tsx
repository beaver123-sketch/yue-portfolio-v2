import type { Metadata } from "next";
import { CatalogControls, CatalogEmpty, catalogSelection, ListingHeader, StudioFrame, StudioLink, ToolCard, type CatalogParams } from "@/components/studio";
import { toolCategories, toolsCatalog } from "@/lib/studio-content";

export const metadata: Metadata = { title: "工具箱" };

export default async function Tools({ searchParams }: { searchParams: CatalogParams }) {
  const { category, query } = await catalogSelection(searchParams, toolCategories);
  const term = query.toLowerCase();
  const shown = toolsCatalog.filter((tool) => (category === "全部" || tool.area === category)
    && [tool.title, tool.area, tool.description].some((value) => value.toLowerCase().includes(term)));
  return <StudioFrame active="/tools">
    <div className="studio-shell studio-listing">
      <ListingHeader title="Tools" label="工具箱" />
      <CatalogControls path="/tools" categories={toolCategories} category={category} query={query} searchLabel="搜索工具" />
      {shown.length
        ? <div className="studio-tool-grid studio-tool-grid-list">{shown.map((tool) => <ToolCard key={tool.id} tool={tool} />)}</div>
        : <CatalogEmpty path="/tools" query={query} label="工具" />}
      <p className="studio-result-count">{shown.length} 个工具</p>
      <div className="studio-detail-end"><StudioLink href="/workspace?tab=projects">打开我的 AI 项目库</StudioLink></div>
    </div>
  </StudioFrame>;
}
