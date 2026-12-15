export type Demo = { file:string; label:string; help:string; width?:number };
const demo = (file:string,label:string,help:string,width?:number):Demo=>({file,label,help,width});
export const prototypes:Record<string,Demo[]>={
  "commerce-insights":[
    demo("november","11 月经营复盘","从左侧选「金币与荣誉券」或「品类结构」，对照销量与金币变化。",1120),
    demo("lifecycle","动态下架工具","切换品类和筛选条件，查看 4 至 6 月的历史基线。",1120),
    demo("october","10 月选品","切换统计指标，比较头像框主题表现。",1060),
    demo("design-brief","12 月设计提需","从历史表现找到四组主题和座驾的设计依据。",1080),
    demo("history","季度商品明细","按品类检查低销量商品，和后续下架规则对照。",1040),
  ],
  "black-friday":[
    demo("friday","活动页面","切到充值榜，试着切换活动阶段和用户排名。",390),
    demo("friday-map","页面跳转图","拖动画布、放大节点，查看活动和领奖路径。",1120),
  ],
  "mall-admin":[demo("shop","商城管理后台","依次查看资源管理和商品管理，对照素材与售卖配置。",1340)],
  "party-background":[
    demo("dynamic","派对背景交互","切换客户端和审核后台，查看选用、提交与审核状态。",420),
    demo("party","自定义背景","从「自定义你的专属背景」进入图片裁切与提交。",416),
  ],
  "recommended-sets":[demo("sets","套装素材配置","在编辑页查看单品、展示背景与底部缩略图的配置。",1330)],
  "store-campaign":[demo("campaign","活动管理","从活动列表进入编辑，检查商品关联、入口和展示时间。",1340)],
  "christmas-store":[demo("christmas","圣诞活动页","浏览限定商品，点击套装查看优惠和购买反馈。",390)],
  "honor-orders":[
    demo("honor","订单履约","从用户订单进入详情，再切换录入渠道，比较不同角色的处理路径。",1440),
    demo("custom-list","定制需求管理","筛选定制礼物和座驾，查看跟进记录。",1290),
    demo("custom-form","配置与列表","对照定制申请表单与后续处理列表。",1320),
  ],
  "official-pk":[demo("official-pk","官方 PK 后台","选择新增活动，查看分组、时间与通知设置。测试消息仅在本页模拟。",1350)],
  "room-ads":[demo("ads","直播间广告位","切换投放条件，查看广告位的配置与展示周期。",1360)],
  "awoo-here":[demo("awoo","猫在呢 · v0.6","切换日常记录、健康档案和小窝，试一试手机端操作。",390)],
  "zhishi":[
    demo("calendar","上海生活日历","浏览月历和节假日。实时天气及活动更新请在原站查看。"),
    demo("letter","时光回信","选择一个日期，体验写一封给未来的信。"),
  ],
  "little-escape":[demo("escape","生活盲盒 · 第二版","选出答案、拆开盲盒，再把想去的地方放进愿望口袋。",390)],
  "party-playground":[demo("party-playground","一起玩 · v0.4","切换首页、创建聚会和聚会房间，体验组局流程。",390)],
  "weekflow":[demo("weekflow","周报工作台","通过演示任务查看本周进度、日历与周报。",1170)],
  "preface":[demo("preface","序页 · 空白工作台","用示例文字体验岗位管理。个人档案未载入，请勿填写私人信息。",1180)],
};
export const hasDemo=(id:string)=>!!prototypes[id]?.length;
