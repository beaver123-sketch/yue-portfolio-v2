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
    case "payment":return <Comparison columns={["全商城","10.25–10.31","11.01–11.07"]} rows={[
      ["销量（件）","16,546","21,509"],["金币消费（万）","11,849.81","13,668.05"]
    ]} note="两段各 7 天，按商品日明细汇总。销量增长约 30%，金币消费增长 15.34%。两项增幅均为全商城周度表现。"/>;
    case "seasonal":return <Bars title="7 款常规套装 · 金币消费" rows={[
      ["10 月",1061000,"106.1 万"],["11 月",1277000,"127.7 万"]
    ]} note="两个月均剔除万圣节限定套装，按相同的 7 款常规商品比较。"/>;
    case "themes":return <Bars title="首次成交后第 8 至 14 天 · 金币消费指数" rows={[
      ["赤焰王冠",187.14,"187.14"],["蔚蓝承诺",100,"100.00"],["缤纷派对",40.95,"40.95"]
    ]} note="以蔚蓝承诺为 100。赤焰王冠比蔚蓝承诺多消耗 500.10 万金币，单是头像框就多了 546 万。其余三类合计反而更低。荣耀之巅只观察到一天金币成交，未参与比较。"/>;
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
