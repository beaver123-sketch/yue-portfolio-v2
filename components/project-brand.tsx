import { IndexCover } from "@/components/portfolio-images";

const identities: Record<string,[string,string,string?]>={
  "awoo-here":["Awoo Here","CAT JOURNAL","/plates/awoo-mark.svg"],
  "beaver":["Beaver","EMBODIED AI"],
  "party-playground":["一起玩","PARTY PLAYGROUND"],
  "weekflow":["Weekflow","WEEKLY REPORT"],
  "preface":["preface","CAREER WORKSPACE","/plates/preface.svg"],
  "yue-studio":["Yue Studio","DESIGN PORTFOLIO","/favicon.svg"]
};
export function ProjectBrand({id,title}:{id:string;title:string}){
  const [name,line,icon]=identities[id];
  return <div className={"ys-art project-brand brand-"+id} aria-hidden="true">
    <IndexCover id={id} name={title}>
      <div className="identity">
        <div className="brand-type">
          {icon&&<img src={icon} alt=""/>}
          {id==="weekflow"&&<i>W.</i>}
          <b>{name}{id==="party-playground"&&<sup>✦</sup>}{(id==="preface"||id==="yue-studio")&&<em>.</em>}</b>
        </div>
        <span>{line}</span>
      </div>
    </IndexCover>
  </div>;
}
