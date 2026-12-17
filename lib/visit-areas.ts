export const areas = {
  home: "首页",
  portfolio: "作品集",
  project: "作品详情",
  tools: "工具箱",
  about: "关于我",
  beaver: "Beaver",
};

export type Area = keyof typeof areas;
export type Visit = { id:string; time:number; area:Area; works:string[]; detail?: { ip:string; location:string; device:string; returning:boolean } };

export function entryArea(path: string): Area | undefined {
  if (path === "/") return "home";
  if (path === "/portfolio") return "portfolio";
  if (path.startsWith("/portfolio/")) return "project";
  if (path === "/about") return "about";
  if (path === "/tools" || path.startsWith("/tools/")) return "tools";
  if (path === "/beaver" || path.startsWith("/beaver/")) return "beaver";
}
