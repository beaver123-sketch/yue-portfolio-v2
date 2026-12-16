"use client";

import { useState } from "react";
import styles from "./commerce-trend.module.css";

// 2026 年 2–11 月商城经营汇总。指数和环比分别从原始合计计算，避免用四舍五入后的指数反推环比。
type Month = {
  month: number;
  index?: [number, number];
  change?: [number, number];
  note: string;
};
const months: Month[] = [
  {month:2, index:[100,100], note:"两平台合并统计的起点。座驾贡献了当月 61.01% 的金币消费。"},
  {month:3, index:[109.17,89.15], change:[9.17,-10.85], note:"派对背景和头像框合计多卖了约九千件，商城金币消费却开始回落。"},
  {month:4, index:[111.48,78.66], change:[2.12,-11.77], note:"销量连续两个月上升，但每售出一件商品带来的金币消费比上月少了 13.60%。"},
  {month:5, index:[124.99,88.28], change:[12.11,12.22], note:"销量和金币消费同步增长。头像框贡献了六成新增销量，座驾贡献了近一半新增金币消费。"},
  {month:6, index:[97.52,62.67], change:[-21.98,-29.01], note:"座驾只占销量净减量的 13.37%，却占金币消费净降额的 66.37%。"},
  {month:7, index:[87.33,58.22], change:[-10.45,-7.10], note:"销量和金币消费连续第二个月回落。与 2 月相比，销量下降 12.67%，金币消费下降 41.78%。"},
  {month:8, note:"仅有 1–17 日的记录。这段时间头像框占销量的 46.11%，座驾占金币消费的 48.08%。不推算整月。"},
  {month:9, index:[100,100], note:"月报不再区分平台，从本月重新计算指数。原表有 621 行重复记录，去重后再比较，10 月的变化方向相同。"},
  {month:10, index:[90.01,107.58], change:[-9.99,7.58], note:"销量下降，金币消费上升。头像框销量减少，但贡献了商城金币消费净增额的 77.75%。"},
  {month:11, index:[101.83,101.62], change:[13.13,-5.54], note:"销量回升，金币消费回落。仅用荣誉券购买的商品占比升至 87.26%，平均每件商品消耗的金币减少了 16.51%。"},
];
const metrics = ["商品销量","金币消费"];
const percent = (value:number) => (value>0?"+":"−")+Math.abs(value).toFixed(2)+"%";
const level = (value:number) => (135-value)/85*100;

export function CommerceTrend() {
  const [selected, select] = useState(5);
  const current = months[selected-2];
  return <figure className={styles.report}>
    <div className={styles.head}>
      <b>2026 年月度走势</b>
      <div>{metrics.map(name=><span key={name}>{name}</span>)}</div>
    </div>
    <div className={styles.plot}>
      {[125,100,75,50].map(n=><div key={n} className={styles.rule} style={{top:level(n)+"%"}}><span>{n}</span></div>)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {metrics.map((name,j)=><g key={name}>
          {[months.slice(0,6),months.slice(7)].map(segment=>
            <polyline key={segment[0].month} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="2.3"
              points={segment.map(m=>[(m.month-2)*10+5,level(m.index![j])].join(",")).join(" ")}/>)}
        </g>)}
      </svg>
      <div className={styles.months} role="group" aria-label="选择月份查看环比">
        {months.map(m=><button key={m.month} type="button" aria-pressed={selected===m.month}
          aria-label={m.month+"月"} onClick={()=>select(m.month)}>
          {m.index ? m.index.map((v,j)=><i key={j} style={{top:level(v)+"%"}}/>) : <small>仅前 17 天</small>}
          <span>{m.month}</span>
        </button>)}
      </div>
    </div>
    <div className={styles.detail} aria-live="polite">
      <div><b>{selected} 月{current.change?"环比":current.index?"基期":"部分数据"}</b>
        {current.change?.map((v,j)=><span key={j}>{metrics[j]} <b>{percent(v)}</b></span>)}</div>
      <p>{current.note}</p>
    </div>
    <figcaption>点选月份可查看明细。2–7 月合并两个平台，9 月起原表未标平台，两段分别以 2 月和 9 月为 100。8 月缺少后半月，折线在此断开。</figcaption>
    <details>
      <summary>查看逐月环比与统计口径</summary>
      <table>
        <thead><tr><th>月份</th><th>销量环比</th><th>金币消费环比</th></tr></thead>
        <tbody>{months.map(m=><tr key={m.month}><th scope="row">{m.month} 月</th>
          {m.change?m.change.map((v,j)=><td key={j}>{percent(v)}</td>):<td colSpan={2}>{m.index?"分段基期":"仅 1–17 日"}</td>}</tr>)}</tbody>
      </table>
      <p>数据来自 2026 年 2–11 月商城经营汇总。1 月缺少记录，12 月尚未结束。9 月按原表汇总。商品销量包含金币和荣誉券购买，混合支付只计一次。金币消费只计实际支付的金币，件均金币按金币消费除以全部销量计算。</p>
    </details>
  </figure>;
}
