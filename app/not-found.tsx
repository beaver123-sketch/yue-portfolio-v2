import { ListingHeader, StudioFrame, StudioLink } from "@/components/studio";

export default function NotFound() {
  return <StudioFrame active=""><div className="studio-shell studio-listing">
    <ListingHeader title="找不到这个页面" label="可以回首页继续浏览作品与工具。" />
    <StudioLink href="/" filled>返回首页</StudioLink>
  </div></StudioFrame>;
}
