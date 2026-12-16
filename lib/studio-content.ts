export type ProjectCategory = "产品" | "独立项目" | "运营" | "视觉与交互" | "建筑与空间";

export type Work = {
  id: string;
  title: string;
  category: ProjectCategory;
  area: string;
  year: string;
  summary: string;
  context: string;
  decisions: { title: string; text: string }[];
  format: string;
  url: string;
};

export const oldStudio = "https://beaver123-sketch.github.io/yue-studio/";

export const works: Work[] = [
  {
    id: "black-friday",
    title: "黑五促销与充值榜",
    category: "产品",
    area: "商业化活动",
    year: "2026",
    summary: "把商品促销、充值榜和奖励领取串成一套移动端活动体验。",
    context: "为海外直播产品设计黑五活动原型。用户可以在同一活动页浏览 SVIP 和靓号优惠，也可以切换到七日金币充值榜查看排名、规则和奖励。",
    decisions: [
      { title: "促销与榜单各有入口", text: "用两个标签页区分购买与冲榜任务，并保持同一个活动入口。促销页聚焦 SVIP 权益和固定靓号，榜单页聚焦排名与奖励。" },
      { title: "覆盖活动的关键时段", text: "预热时说明优惠何时生效，活动中展示榜单，活动结束后在榜单位置提供奖励领取入口。" },
    ],
    format: "移动端交互原型，榜单数据为演示内容。",
    url: "https://beaver123-sketch.github.io/black-friday-2026-prototype/",
  },
  {
    id: "commerce-insights",
    title: "商城经营与增长策略",
    category: "产品",
    area: "商城 · 商业化",
    year: "2026",
    summary: "复盘 2–11 月的品类与支付结构，解释 5 月量额齐升和 11 月销量回升、金币消费回落的原因。",
    context: "负责虚拟商品商城经营分析，结合支付方式、品类与单品表现，制定新品选题、节日套装和商品下架策略。",
    decisions: [
      { title: "统一分析口径", text: "按平台与月份组织经营分析，使同一月份的整体表现和新品表现可以来回查阅。" },
      { title: "用历史记录辅助上新", text: "通过商品题材标签和已登记的设计记录核对重复题材，为新品设计提需保留可追溯的参考。" },
    ],
    format: "可访问的数据后台，数据与管理权限由原站维护。",
    url: "https://beaver123-sketch.github.io/mall-lifecycle-sop/",
  },
  {
    id: "honor-orders",
    title: "荣誉订单履约与后台管理",
    category: "产品",
    area: "平台功能",
    year: "2026",
    summary: "把用户订单、海外员工录入和区域录入串起来，让每一次履约都能找到处理人、进度与操作记录。",
    context: "账号解封、广告展示、定制礼物和定制座驾需要不同团队接力。订单来源、处理状态和提交材料分散时，接手人要反复确认谁跟进过、下一步缺什么。我将用户订单、海外员工录入和区域录入分开，让处理人能沿着同一笔订单回查申请、交付和修改。",
    decisions: [
      { title: "按订单来源和权益分工", text: "先按来源进入列表，再区分解封、Banner 与开屏、定制礼物、定制座驾。各类权益只展示处理时需要的材料和交付字段。" },
      { title: "为误操作留出回退路径", text: "允许处理人纠正已录入的状态，保留最初录入事实。操作日志记录修改时间、操作人和前后状态，便于交接时核对。" },
      { title: "减少重复通知", text: "海外员工和区域录入首次编辑时触发通知，并随消息附上操作人。后续补充同一条记录时，可以从日志查看详细变化。" },
    ],
    format: "后台交互原型。",
    url: "https://beaver123-sketch.github.io/honor-order-admin/",
  },
  {
    id: "awoo-here",
    title: "AWOO · 猫在呢",
    category: "独立项目",
    area: "个人应用",
    year: "2026",
    summary: "猫在呢（Awoo Here）是一款猫咪日常记录应用，把健康档案和生活记录收进每只猫的像素小窝。",
    context: "面向养猫人的手机端记录工具，支持为多只猫分别建立资料、记录日常和维护健康档案。",
    decisions: [
      { title: "每只猫都有自己的档案", text: "头像支持相册上传和裁剪，日常和健康记录随当前猫咪切换。" },
      { title: "记录与互动放在同一处", text: "健康记录支持体重、疫苗、驱虫与就诊，像素小窝保留轻量的日常互动。" },
    ],
    format: "可体验的个人应用，记录保存在使用者的浏览器。",
    url: "https://awoo-here-z49l.vercel.app",
  },
];

export const categories = ["全部", "产品", "运营", "独立项目", "视觉与交互", "建筑与空间"] as const;
export const toolCategories = ["全部", "数据分析", "交互原型", "个人应用"] as const;

export type Tool = {
  id: string;
  title: string;
  area: Exclude<(typeof toolCategories)[number], "全部">;
  description: string;
  work: Work;
};

export const toolsCatalog: Tool[] = [
  { id: "commerce-insights", title: "商城经营数据分析后台", area: "数据分析", description: "查看经营总览、新品分析与设计方向。", work: works[1] },
  { id: "black-friday", title: "黑五促销活动原型", area: "交互原型", description: "体验促销、充值榜与奖励领取的页面流程。", work: works[0] },
  { id: "honor-orders", title: "荣誉订单管理原型", area: "交互原型", description: "查看荣誉订单的后台列表与处理流程。", work: works[2] },
  { id: "awoo-here", title: "AWOO · 猫在呢", area: "个人应用", description: "记录猫咪日常与健康档案，布置一个像素小窝。", work: works[3] },
];
