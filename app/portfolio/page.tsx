import type { Metadata } from "next";
import { CatalogControls, CatalogEmpty, catalogSelection, ListingHeader, StudioFrame, type CatalogParams } from "@/components/studio";
import { ImageDirectory, EditDirectory } from "@/components/portfolio-images";
import { WorkIndex, IndexFoot } from "@/components/work-index";
import { catalogue } from "@/lib/work-index";
import { categories } from "@/lib/studio-content";

export const metadata: Metadata = { title: "作品集" };

export default async function Portfolio({ searchParams }: { searchParams: CatalogParams }) {
  const { category, query } = await catalogSelection(searchParams, categories);
  const result=catalogue(category,query);
  return <StudioFrame active="/portfolio">
    <ImageDirectory>
      <div id="works-top" className="studio-shell studio-listing yc-index wi-index">
        <div className="ys-index-title">
          <ListingHeader title="Selected Works" label={category==="全部"?"作品总览":category}/>
          <EditDirectory key={category} category={category}/>
        </div>
        <CatalogControls path="/portfolio" categories={categories} category={category} query={query} searchLabel="搜索作品" />
        {result.total?<><WorkIndex {...result} category={category} query={query}/><IndexFoot total={result.total}/></>:
          <CatalogEmpty path="/portfolio" query={query} label="作品"/>}
      </div>
    </ImageDirectory>
  </StudioFrame>;
}
