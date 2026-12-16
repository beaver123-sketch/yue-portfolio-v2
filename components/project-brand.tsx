import { Bot } from "lucide-react";
import type { ReactNode } from "react";

const brands: Record<string, { name: string; mark: ReactNode }> = {
  "awoo-here": { name:"AWOO", mark:<img src="/plates/awoo-mark.svg" alt=""/> },
  beaver: { name:"Beaver", mark:<Bot strokeWidth={1.7}/> },
  zhishi: { name:"知时", mark:
    <svg viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="13" fill="#264f42"/>
      <g transform="translate(4 4)">
        <path d="M16 4v24M4 16h24M8 8l16 16M24 8 8 24" stroke="#fffaf0" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="5.5" fill="#fffaf0"/>
      </g>
    </svg> },
  "little-escape": { name:"小小出逃", mark:
    <svg viewBox="0 0 44 44" fill="none" stroke="#ab4444" strokeWidth="1.6">
      <rect x="4" y="4" width="36" height="36" rx="12" transform="rotate(-8 22 22)"/>
      <path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z" transform="translate(10 10)"/>
    </svg> },
  "party-playground": { name:"一起玩", mark:<i>✦</i> },
  weekflow: { name:"Weekflow", mark:<i>W.</i> },
  "yue-studio": { name:"Yue Studio", mark:<img src="/favicon.svg" alt=""/> },
};

export function ProjectBrand({id,title}:{id:string;title:string}) {
  const {name,mark}=brands[id] ?? {name:title,mark:<i>{title.slice(0,1)}</i>};
  return <div className={"ys-art project-brand brand-"+id} aria-hidden="true">
    <div className="brand-type">{mark}<b>{name}</b></div>
  </div>;
}
