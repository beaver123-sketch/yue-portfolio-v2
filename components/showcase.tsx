import { IndexCover } from "./portfolio-images";
import styles from "./showcase.module.css";

const scene = (name:string) => "/plates/showcase/"+name+".webp";
const plate = (name:string) => "/plates/small/"+name+".webp";

function Triptych({names}:{names:string[]}) {
  return <div className={styles.triptych}>{names.map(name=>
    <div key={name}><img src={plate(name)} alt="" loading="lazy"/></div>
  )}</div>;
}

const artworks = {
  "commerce-insights": <div className={styles.mall}>
    <div className={styles.crown}><img src={scene("crown")} alt=""/></div>
    <div className={styles.phone}><img src={scene("shop")} alt=""/></div>
    <div className={styles.wreath}><img src={scene("wreath")} alt=""/></div>
  </div>,
  "honor-orders": <div className={styles.orders}>
    <div className={styles.window}><img src={scene("orders")} alt=""/></div>
    <div className={styles.tabs}><img src={scene("orders")} alt=""/></div>
  </div>,
  "ai-gift-series": <div className={styles.island}>
    <img className={styles.beach} src={scene("beach")} alt=""/>
    <div className={styles.reef}><img src="/plates/showcase/reef.png" alt=""/></div>
  </div>,
  "awoo-here": <div className={styles.awoo}><img src={scene("awoo")} alt=""/></div>,
  "city-posters": <Triptych names={["city-2","city-walk","city-5"]}/>,
  "moon-odyssey": <Triptych names={["moon-rabbit","moon-flight","moon-tree"]}/>,
  "visitor-center": <div className={styles.lake}><img src={plate("visitor-new")} alt="" loading="lazy"/></div>,
  "zhishi": <div className={styles.calendar}>
    <div className={styles.window}><img src={plate("time-desktop")} alt="" loading="lazy"/></div>
    <div className={styles.phone}><img src={plate("time-mobile")} alt="" loading="lazy"/></div>
  </div>,
  "little-escape": <div className={styles.escape}>
    <div className={styles.phone}><img src={plate("escape-1")} alt="" loading="lazy"/></div>
    <div className={styles.phone}><img src={plate("escape-2")} alt="" loading="lazy"/></div>
  </div>,
};
export const hasShowcase = (id:string) => Object.hasOwn(artworks,id);
export function Showcase({id,title}:{id:string;title:string}) {
  return <div className={"ys-art "+styles.frame} aria-hidden="true">
    <IndexCover id={id} name={title}>{artworks[id as keyof typeof artworks]}</IndexCover>
  </div>;
}
