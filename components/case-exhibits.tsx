import { CommerceTrend } from "./commerce-trend";
import type { Exhibit } from "@/lib/product-cases";

type Row = [string, string, string];
function Comparison({ columns, rows, note }: { columns: Row; rows: Row[]; note: string }) {
  return <figure className="yc-table"><table>
    <thead><tr>{columns.map(cell => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
    <tbody>{rows.map(([title,a,b]) => <tr key={title}><th scope="row">{title}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
  </table><figcaption>{note}</figcaption></figure>;
}

function Bars({ title, rows, note }: {title:string; rows: [string,number,string][]; note:string}) {
  const maximum=Math.max(...rows.map(([,v])=>Math.abs(v)));
  const diverging=rows.some(([,v])=>v<0);
  return <figure className={"yc-bars" + (diverging ? " diverging" : "")}>
    <h4>{title}</h4>
    {rows.map(([label,v,text]) => <div className="yc-bar" key={label}><span>{label}</span>
      <div className="yc-track" aria-hidden="true">
        <i className={v<0?"decline":""} style={{width: Math.abs(v) / maximum * (diverging ? 50 : 100) + "%"}}/>
      </div><b>{text}</b></div>)}
    <figcaption>{note}</figcaption>
  </figure>;
}

export function CaseExhibit({ type }: {type:Exhibit}) {
  switch (type) {
    case "trend":return <CommerceTrend/>;
    case "contribution":return <Comparison columns={["5 月较 4 月","销量增量占比","金币增量占比"]} rows={[
      ["头像框","61.82%","13.10%"],["派对背景","30.96%","4.31%"],["座驾","3.36%","44.73%"],["靓号","0.09%","32.10%"],["其他品类","3.77%","5.75%"]
    ]} note="各品类当月与上月的差额，除以全商城同一指标的净增量。占比按原始金额和件数计算，四舍五入后合计可能略有差异。"/>;
    case "payment":return <Comparison columns={["销量占比","10 月","11 月"]} rows={[
      ["仅荣誉券","82.01%","87.26%"],["仅金币","17.99%","12.74%"],["混合支付","低于 0.01%","0%"]
    ]} note="11 月销量增长 13.13%，金币消费下降 5.54%。支付结构发生了变化，仅凭月度汇总无法判断具体用户是否从金币转向荣誉券。"/>;
    case "seasonal":return <Bars title="7 款常规套装 · 金币消费指数" rows={[
      ["10 月",100,"100"],["11 月",120.36,"120.36"]
    ]} note="以 10 月为 100，剔除万圣节限定套装，按相同的 7 款常规商品比较。"/>;
    case "themes":return <Bars title="首次成交后第 8 至 14 天 · 金币消费指数" rows={[
      ["赤焰王冠",187.14,"187.14"],["蔚蓝承诺",100,"100.00"],["缤纷派对",40.95,"40.95"]
    ]} note="以蔚蓝承诺为 100。赤焰王冠的增量主要来自头像框，其余三类合计低于蔚蓝承诺。荣耀之巅只观察到一天金币成交，未参与比较。"/>;
    case "shelf":return <Comparison columns={["品类","评估款数","拟下架款数"]} rows={[
      ["头像框","152","38"],["派对背景","170","42"],["资料卡","77","19"],["聊天气泡","64","16"],["座驾","32","0"],["合计","495","115"]
    ]} note="按 90 天专项表计算，候选款占评估款数的 23.23%、销量的 2.35%、折算金额的 1.50%。仅在这次评估中，每 1,000 金币按 1 张荣誉券折算。"/>;
    case "friday":return <Comparison columns={["阶段","促销页","榜单页"]} rows={[
      ["预热","原价与开售提示","查看规则"],["活动 7 天","限时优惠","累计充值排名"],["结束后 24 小时","优惠结束","手动领取奖励"]
    ]} note="预热期、正式活动期和奖励领取期分别控制。已领取状态不重复发奖。"/>;
    case "admin":return <Comparison columns={["后台状态","时间条件","前台结果"]} rows={[
      ["已下架","任意","隐藏"],["已上架","未到生效时间","隐藏"],["已上架","有效期内","可展示并购买"],["已上架","已过期","隐藏"]
    ]} note="未配置开始或结束时间时，不限制对应的时间边界。"/>;
    case "background":return <Comparison columns={["使用场景","常规设备","低端设备"]} rows={[
      ["商城预览","动效 5 次","动效 5 次"],["房主使用","循环播放","循环播放"],["其他人观看","循环播放","保留静态底图"]
    ]} note="房间同步的是背景选择。每位观看者的设备决定实际的播放方式。"/>;
    case "island":return <Bars title="海岛奇遇 · 达到不同点亮档位的人数" rows={[
      ["点亮 3 款",563,"563 人"],["点亮 5 款",19,"19 人"]
    ]} note="五款档人数相当于三款档的 3.37%。这是两个档位的人数对比，不能直接当作同一批用户的流失率。"/>;
    case "week":return <Bars title="连续七天领齐奖励的比例" rows={[
      ["前一期",13.69,"13.69%"],["后一期",7.91,"7.91%"]
    ]} note="领齐率下降 5.78 个百分点。第七日平台留存衡量用户是否回来，两项指标的含义不同。"/>;
    case "album":return <Bars title="六本图鉴分别统计后合计的完成 UV" rows={[
      ["前一期",1415,"1,415"],["后一期",2578,"2,578"]
    ]} note="按每本图鉴分别去重，两个对比期合计增长 82.2%。同一用户可能在多本图鉴中出现。"/>;
  }
}
