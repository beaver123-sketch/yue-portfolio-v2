import { platform, independent } from "@/lib/extended-work";

export const disciplines = [
  { key:"platform",label:"产品",en:"Product", intro:"会员成长、平台工具与体验研究。" },
  { key:"independent",label:"独立项目",en:"Independent",intro:"以生活与工作中的小问题为起点，做出可以自己使用的应用。" },
  { key:"operations", label:"运营", en:"Operations", intro:"从内容选题、作者邀约到线下体验，回看一次活动如何影响创作与搜索。" },
  { key:"visual", label:"视觉与交互", en:"Visual & Interaction", intro:"节气插画、移动端交互、光影叙事与平面排版。" },
  { key:"architecture", label:"建筑与空间", en:"Architecture", intro:"从场地和使用者出发，对照效果图、平面与剖面，看空间如何被使用。" },
] as const;
export type Discipline = (typeof disciplines)[number]["key"];
export type Plate = { id:string; label:string; art?:string };
type Pair = [string,string];
type Table = { columns:string[]; rows:string[][]; note?:string };
type Part = {
  title:string; text:string; points?:Pair[]; images?:Plate[]; layout?:"pair"|"trio"|"long"|"posters"|"steps"|"wide";
  table?:Table;
};
export type CreativeCase = {
  id:string; field:Discipline; name:string; tag:string; year:string; role:string; lead:string;
  cover:Plate; summary:string; parts:Part[]; stats?:Pair[]; footnote?:string; link?:[string,string];
  accent?:string; indexLabel?:string; extraTags?:string;
};
type Story=Omit<CreativeCase,"field">;
const plate=(art:string,label:string):Plate=>({id:art,label,art});
const cover=(label:string,art?:string):Plate=>({id:"cover",label,art});
const add=(id:string,label:string):Plate=>({id,label});
const operations:Story[]=[
  {
    id:"just-go", name:"先出发再说 · 这一次邮轮出海", tag:"小红书 × MSC 地中海邮轮", year:"2024.11 – 2025.02",
    role:"小红书城市生活组 · 内容运营实习生", extraTags:"轻快游 S级营销活动 红薯旅行家 整合营销",
    lead:"一张船票，怎样让更多人愿意写下自己的旅行？",
    summary:"以「轻松出行，快速充电」为主题，把创作话题、作者招募和五天四晚的邮轮体验连在一起。我从方案策划参与到现场执行，最后回到笔记、作者和搜索数据复盘。",
    cover:cover("活动主视觉 · 先出发再说","go-kv"),
    stats:[["32.05 万","活动笔记发布量"],["60.1 亿","累计曝光"],["320.5%","发布目标达成率"]],
    footnote:"团队活动数据，统计期为 2024 年 11 月 20 日至 2025 年 2 月 16 日。线下航程为 2025 年 1 月 21 至 25 日。",
    parts:[
      {title:"我参与了哪些环节",text:"年底出游，做行程、赶景点和拍好看的照片本身也可能让人疲惫。团队把「轻快游」拆成用户能写、作者能拍、现场能体验的具体情境。",
        points:[["前期策划","参与趋势研究、活动目标和内容赛道讨论，整理活动资源需求。"],["出发准备","参与资源申请、物料与设计对接、作者邀约和社群维护。"],["登船执行","跟进作者沟通、现场活动与临时问题处理。"],["活动结束","参与内容效果复盘，比较不同选题的发布与阅读表现。"]],
        images:[plate("go-ticket","登船前 · 作者收到的邀请物料"),plate("go-topics","线上招募 · 四个子话题")],layout:"pair"},
      {title:"把一次旅行拆成四种写法",text:"从「临时决定去哪里」「不打卡，去感受」「随手记录」和「找同频搭子」四个角度邀请投稿。用流量奖励、邮轮入场券、目的地体验券、旅行心愿和周边抽奖，分别承接愿意写、想参与和想登船的人。",
        images:[plate("go-incentives","活动物料 · 参与规则与五类激励"),add("entry","活动首页、话题页与发布入口")],
        table:{columns:["话题","笔记发布","累计曝光"],rows:[["先出发再说","14.93 万","36.98 亿"],["不为打卡的旅行","19.34 万","39.44 亿"],["出发就是最好的计划","1.63 万","11.12 亿"],["和同频的人一起看世界","1.72 万","3.95 亿"],["我的旅行要实况","6,168","4.21 亿"]],note:"同一篇笔记可能参与多个话题，各行不能相加。「不为打卡的旅行」在这五个话题中发布量和曝光量都最高。"}},
      {title:"谁登船，谁在持续创作",text:"65 组参与作者中，55 组来自定向邀约，另外 10 个名额通过线上投稿和审核选出。作者运营既要覆盖稳定创作的旅行作者，也给普通投稿者保留登船机会。",
        points:[["资源入口","开屏点击率为 7.39%，同期大盘为 4.88%，相差 2.51 个百分点。活动页获得 89 万次浏览、57 万访客，人均停留 179 秒。"],["登船作者","截至 2 月 16 日，线下活动相关作者发布 121 篇笔记，累计曝光 3,130.8 万、互动 55.08 万，其中有 7 篇万赞笔记。"]],
        images:[add("creator","获准展示的作者笔记或社群运营物料，隐去个人信息")]},
      {title:"用一本护照让作者自己决定路线",text:"方案从 V2 的「和世界尽兴碰面」调整为 V3 的「充电式旅行」。把看、说、触、听四种体验分散到不同甲板和室内空间。用户自己决定从哪里开始，探索后盖章，再到兑换处领取周边。",
        images:[plate("go-see","看 · 甲板取景装置"),plate("go-say","说 · 情绪灯塔"),plate("go-touch","触 · 浪漫抱抱"),plate("go-hear","听 · 地球唱片")],layout:"pair"},
      {title:"从效果图走到船上",text:"V3 进一步确定装置尺寸、材质、搭建时间和船方配合项。我的工作包括跟进物料与点位的对接。下方第一张是团队方案效果图，其余图片来自活动复盘。",
        images:[plate("go-redeem","方案效果图 · 满电兑换处"),plate("go-gifts","现场物料 · 徽章、挂件与登船纪念品")],layout:"pair"},
      {title:"现场体验如何变成一篇笔记",text:"导视告诉参与者去哪里，印章记录完成过的体验。到福冈后，一只可以随身带走的小风车成为拍摄线索。同一件道具可以出现在不同的街景和海边，给作者留下自己的表达空间。",
        images:[plate("go-map","现场 · 探索地图"),plate("go-sign","现场 · 寻找盖章点"),plate("go-book","现场 · 充电护照"),plate("go-stamp","现场 · 手动集章"),plate("go-windmill","福冈 · 同一只风车的两种取景")],layout:"steps"},
      {title:"用目标和实际结果复盘",text:"这次活动共获得 12.84 亿次阅读、616 篇万赞笔记。活动期间，全站邮轮内容渗透率环比提升 110%，MSC 站内搜索指数环比提升 83%。两项变化还会受到同期其他投放与出游需求的影响。",
        table:{columns:["团队指标","目标","实际","达成率"],rows:[["活动笔记","10 万","32.05 万","320.5%"],["爆 CES 笔记","6,000","1.87 万","约 312%"],["旅游类目爆 CES 笔记","6,000","1.08 万","180%"],["5 千粉以上作者视频","1 万","1.24 万","124%"],["5 万粉以上标杆作者","10 位","18 位","180%"]],note:"爆 CES 沿用活动复盘的内容表现分级。旅游类目为其中一个统计范围。表中为团队结果，点击、投稿和登船作者的统计人群不同。"},
        images:[add("impact","可展示的项目复盘图或代表性笔记，隐藏账号与内部字段")]},
      {title:"下一次要验证什么",text:"对没有登船的参与者，简单的选题也应当足够吸引人。下一次我会把投稿人群按是否参与线下体验分开，比较每组在活动结束后继续创作的比例，判断哪些选题值得长期保留。"}
    ]
  },
  {
    id:"travel-experience",name:"红薯旅行体验官",tag:"小红书 · 文旅合作",year:"2024 – 2025",role:"内容运营实习生",
    lead:"把目的地资源转成创作者愿意亲自走一遍的路线。",summary:"文旅方希望介绍目的地，创作者需要一段值得分享的体验。我参与两端的沟通、博主招募和线下执行。",cover:cover("目的地活动主视觉或官方招募海报"),
    stats:[["+50%","用户创作内容增长"],["100 万+","笔记曝光"],["+200%","搜索量增长"]],
    footnote:"沿用项目整体复盘口径，曝光为累计量。增长指标分别对应内容和搜索。",
    parts:[
      {title:"先问创作者想体验什么",text:"对接文旅资源时，先梳理能实际体验的地点、活动和时间，再匹配旅行博主的内容方向。招募时关注过往笔记的叙事方式，让同一目的地可以产生不同的讲述角度。",images:[add("brief","文旅合作路线或博主招募说明")]},
      {title:"从现场执行追到目的地搜索",text:"线下跟进博主行程和活动协调。复盘时分别看有多少人写、笔记被看见多少次，以及用户是否主动搜索目的地，避免把浏览直接当作到访。",images:[add("field","现场体验或活动照片"),add("notes","代表性笔记与对应目的地，隐藏作者身份")],layout:"pair"}
    ]},
  {
    id:"holiday-food-travel",name:"国庆划得来逛吃",tag:"小红书 · 节点活动",year:"2024",role:"内容运营实习生",lead:"假期去哪里，到了以后吃什么？",
    summary:"把旅行和本地美食放到同一条路线里。我参与热点梳理、活动路书、页面配置、话题维护和作者邀约。",cover:cover("国庆活动主视觉或活动页首屏"),
    stats:[["+166%","篇均阅读量"],["+233%","主话题阅读量"],["+900%","核心地点搜索量"]],footnote:"活动团队复盘中的相对变化。地点搜索是兴趣信号，无法据此推算实际到店人数。",
    parts:[
      {title:"把零散推荐组织成路书",text:"从假期出行热点中提取目的地，再围绕当地值得逛、值得吃的地点组织选题。活动页承接路书和话题，作者提供不同的走法与消费体验。",images:[add("guide","活动路书或路线地图"),add("page","话题页和活动入口")],layout:"pair"},
      {title:"读完一篇笔记，下一步是什么",text:"篇均阅读看单篇吸引力，主话题阅读看整体覆盖，核心地点搜索反映进一步了解的意愿。复盘时把三类数据分开，下一轮优先跟踪哪些路线能让读者继续查地点。",images:[add("report","活动复盘趋势，保留对比周期和统计口径")]}
    ]},
  {
    id:"channel-content",name:"喜马拉雅 · 多平台内容分发",tag:"喜马拉雅 · 用户增长",year:"2024.05 – 08",role:"内容运营实习生",
    lead:"同一段音频，在阅读和音乐渠道该如何介绍？",summary:"参与京东读书、华为阅读和 OPPO 音乐等合作渠道的内容分发，整理渠道数据并跟进推荐素材和文案调整。",cover:cover("合作渠道的内容推荐位对照"),
    stats:[["+23%","渠道转化率相对提升"],["+15%","留存率相对提升"],["+30%","分发效率提升"]],footnote:"相关渠道的团队复盘结果，三个百分比均为相对变化。",
    parts:[
      {title:"先区分内容场景",text:"阅读平台上的用户可能先看题材和故事，音乐场景下的用户更容易从声音和时长做决定。我整理各渠道的推荐要求，把标题、封面和推荐语放在实际展示位置里比较。",images:[add("examples","同一内容在两种渠道的推荐位截图")]},
      {title:"按来源回看效果",text:"将应用商店搜索广告、换量和预装渠道的数据分开整理，跟进素材投放与数据回收。把进入后的留存与前端转化并列看，避免仅凭首次点击筛选素材。",images:[add("breakdown","已隐去合作方敏感信息的分渠道复盘")]},
    ]},
  {
    id:"spring-festival-ip",name:"迪士尼 · 春节 IP 联动",year:"2025",tag:"小红书 · 品牌提案",role:"商业化运营实习生 · 提案阶段",
    lead:"让一个新年祝福贯穿进入页面、互动与出游计划。",summary:"围绕「祝你拥有神奇的一天」，参与梳理春节主题素材、站内互动广告和线下游园场景的衔接。",cover:cover("获准使用的春节提案封面"),indexLabel:"春节 IP",accent:"festival",
    parts:[
      {title:"第一次看到，怎样记住主题",text:"入口动效承担节日氛围和主题识别。进入内容页后，提案把点赞触发的电子烟花放在用户已有的互动动作上，让祝福与反馈发生在同一个位置。",images:[add("motion","入口动效关键帧"),add("like","点赞烟花效果稿")],layout:"pair"},
      {title:"从节日互动到游园兴趣",text:"我参与整理站内资源与创意形式的对应关系。提案把品牌记忆、主动互动和出游意向分开观察，分别对应主题曝光、点赞参与及后续搜索。",images:[add("journey","脱敏后的用户路径与资源位示意")]}
    ]},
  {
    id:"march-voucher",name:"美团 · 三月神券",year:"2025",tag:"小红书 · 品牌提案",role:"商业化运营实习生 · 提案阶段",
    lead:"把一张优惠券放进用户已经在考虑的生活场景。",summary:"参与整理定制 IP 合作资料，围绕「共建好生活，生意新增长」梳理品牌诉求、平台内容和创意资源。",cover:cover("获准展示的三月神券提案封面"),indexLabel:"三月神券",accent:"march",
    parts:[
      {title:"先从生活决策找切入点",text:"浏览本地生活内容时，用户既在找去哪儿的灵感，也想知道是否划算。提案先匹配能说明消费情境的内容，再安排品牌权益出现的位置。",images:[add("concept","品牌诉求与内容方向对照")]},
      {title:"分开衡量兴趣与行动",text:"我参与梳理创意素材与合作逻辑。评估时可分别追踪笔记互动、权益入口点击和后续领取，避免将站内阅读直接视为消费。",images:[add("plan","资源排期或互动方案，移除报价和内部字段")]}
    ]}
];

const visual:Story[]=[
  {
    id:"moon-odyssey",name:"月升奥德赛",year:"2024",tag:"光影叙事 · AI 辅助视觉",role:"中秋光影秀与沉浸式体验 · 团队概念方案",
    lead:"从上海的夜色走进一轮月亮。",summary:"以月亮的升起和圆满为线索，把中秋神话拆成连续场景。通过舞台明暗变化、人物动作与光影节奏，引导观众从城市街景进入月宫。",cover:cover("概念画面 · 嫦娥奔月","moon-flight"),
    extraTags:"Midjourney Stable Diffusion ControlNet 光影秀 交互设计",
    parts:[
      {title:"从哪里开始讲一个熟悉的故事",text:"开场只保留星光，随后让圆月照亮城市轮廓。女孩步入中华艺术宫，画面从建筑过渡到飞天人物，观众跟随她的视线进入神话。",images:[add("storyboard","城市夜景到月宫的连续分镜或舞台示意图")]},
      {title:"让不同篇章共享一束光",text:"在嫦娥奔月、玉兔捣药、吴刚伐桂与玄宗游月四幕中重复圆形构图和暖色背光。换场时保留月亮的位置，以捣药与伐桂的节奏区分角色。",images:[plate("moon-rabbit","第二幕 · 玉兔捣药"),plate("moon-tree","第三幕 · 吴刚伐桂")],layout:"pair"},
      {title:"从风格测试到关键画面",text:"用 Midjourney 和 Stable Diffusion 辅助生成概念图，借助 ControlNet 约束构图，以角色风格测试检查同一人物在不同画面中的一致性。以上展示为方案阶段视觉稿。",images:[add("study","构图控制、颜色测试或角色迭代过程")]},
    ]},
  {
    id:"zhishi",name:"知时 · 上海生活日历",year:"2026",tag:"界面设计 · 节气插画",role:"独立项目 · 视觉与界面设计",
    lead:"换一个季节，还能在原来的位置找到今天。",summary:"保留月历、天气和待办的位置，用江景、花卉与信封插画表现节气变化。首批九套水彩主题覆盖六个春季节气和三个秋季节气。",cover:cover("九套节气水彩插画总览","time-nine"),
    link:["打开知时日历","https://zhishi-shanghai-calendar.vercel.app/"], extraTags:"UI 网页设计 APP 水彩 24节气",
    parts:[
      {title:"让日历始终容易读",text:"页面顶部保留日期和当月工作日，月历主体为文字与日程留出空间。插画放在页面边缘和内容空隙，待办、纪念日与未来信件仍可在原来的位置操作。",images:[plate("time-desktop","桌面端 · 月历和日常安排"),plate("time-mobile","移动端 · 保留每个模块的完整内容")],layout:"long"},
      {title:"同一座城市，九种时节",text:"每套插画都围绕江畔远景、花卉局部、城市景物和一封信展开。跟随节气时自动切换主题，也可以手动预览。其余十五个节气沿用原有插画。",images:["立春","雨水","惊蛰","春分","清明","谷雨","立秋","寒露","霜降"].map((label,i)=>plate("season-"+(i+1),label)),layout:"trio"},
      {title:"让装饰服从操作",text:"把画面拆成独立插画层，月历、按钮和输入区继续保留可交互的网页结构。缩小到手机宽度时，先保留日期与任务的可读性。",images:[add("switch","主题选择器与换肤前后的实机截图")]}
    ]},
  {
    id:"little-escape",name:"小小出逃 · 生活盲盒",year:"2026",tag:"移动交互 · 原型",role:"个人项目 · 第二版交互探索",extraTags:"APP UI 出行 出游",
    lead:"答一道熟悉的题，换一张周末出走的提议。",summary:"把「今天去哪儿」拆成一次轻量选择。先用老剧趣味题破冰，揭晓后只展示一张目的地卡，给出人均花费、预计耗时和可执行的安排。",cover:cover("答题与拆盲盒 · 手机原型","escape-1"),
    parts:[
      {title:"翻开卡片之前只做一次选择",text:"一道题搭配四个答案。选择后再拆开盲盒，让用户先表达当下心情，暂时不用面对长长的目的地清单。页面以低饱和粉色突出盲盒和当前操作。",images:[add("pick","选中答案与开盒过程的关键状态")]},
      {title:"一张卡片也能做出行决定",text:"卡片先解释推荐理由，再呈现地点、费用、时间和三条行动建议。以南北湖为例，同一页就能判断这次行程是否适合自己，想去时再加入出逃计划。",images:[plate("escape-2","开盒结果 · 南北湖一日建议")],layout:"long"},
      {title:"留下想法，等有空再出发",text:"把历史开盒和出逃计划放在底部不同入口。刚看到的灵感可以回查，真正准备执行的计划另行收集。",images:[add("saved","盲盒口袋与出逃计划页面")]}
    ]},
  {
    id:"city-posters",name:"城市与公共生活",year:"2020 / 2026",footnote:"原作来自城市设计读书笔记。2026 年补充高清整理稿和 AI 辅助的海报延展，图中数值用于版式研究。",tag:"系列海报 · 信息设计",role:"个人平面作品 · 城市阅读研究",extraTags:"哥本哈根 海报设计 城市 DESIGN",
    lead:"如果一座城市有性格，怎样排在一张纸上？",summary:"读完《公共空间与公共生活》，我选择哥本哈根的步行、绿地与街角作为线索。用大字、照片与数据并置，给读者安排远看标题、近读细节的两种距离。",
    cover:cover("城市设计 · 黑白字体海报","city-1"),
    parts:[
      {title:"在照片和数据之间搭一座桥",text:"以蓝色收束高密度文字，用街区航拍交代城市尺度。数字放在阅读路径的起点，照片和注释帮助读者把变化落到具体街道上。",images:[plate("city-2","哥本哈根 · 城市与街区"),plate("city-3","公共空间 · 研究方法与成果")],layout:"posters"},
      {title:"让字形本身带出空间感",text:"「现状」用左右大字夹住街景，「发展」让文字随街道透视向纵深延伸。最后一页用历史时间与拼贴照片，把阅读从一条街带回城市变化。",images:[plate("city-4","现状 · 街道观察"),plate("city-5","发展过程 · 透视字形"),plate("city-6","新旧城市 · 时间拼贴")],layout:"trio"},
      {title:"延展海报 · 步行城市",text:"第二组沿着同一条街提出三个问题。人流如何变化，经过的人为什么停下，步行街怎样把空间还给行人？黑白街景、蓝绿色图表和斜切分栏串起整组阅读笔记。",images:[plate("city-series","空间与人流、从经过到停留、把城市还给人 · 三联海报"),plate("city-walk","空间与人流 · 单幅排版"),plate("city-study","三联海报 · 蓝色版式对照")]},
      {title:"从建筑观察到版式",text:"步行路线决定人在城市里先看到什么，字号、留白和图像比例则决定读者在纸上先看到什么。这是这组作品共用的设计方法。",images:[add("exhibit","印刷实物、展陈全景或排版过程")]},
    ]},
  {
    id:"brand-visuals",name:"洁清贝 · 洗护系列",year:"2026",tag:"电商视觉 · 系列图",role:"视觉编排与 AI 辅助设计探索",
    lead:"同一货架上的三款商品，怎样一眼辨认？",summary:"三套商品图共用五张的阅读顺序。先认品类与包装，再看配方、使用情境和规格。用蓝白和粉色分开清洁与香氛两组视觉。",cover:cover("天然椰油本色皂 · 商品主图","brand-1-1"),
    parts:[
      {title:"天然椰油本色皂",text:"第一张放大包装轮廓，后续将配方、清洁情境、衣物接触与规格拆开，减少读者在单张图上寻找信息的时间。",images:["配方","清洁情境","衣物体验","规格与使用"].map((name,i)=>plate("brand-1-"+(i+2),name)),layout:"pair"},
      {title:"泡洗粉",text:"让大包装成为画面重心。保留一致的品牌位置和标题层级，每次只突出一个阅读重点。",images:["商品主图","配方解读","洗护情境","衣物护理","规格与使用"].map((name,i)=>plate("brand-2-"+(i+1),name)),layout:"trio"},
      {title:"香水香氛皂露",text:"改用柔和的粉色和花卉细节表示香氛主题，延续相同的产品识别和信息顺序。以下为视觉方案展示。",images:["商品主图","香氛主题","日常洗衣","穿着场景","产品信息"].map((name,i)=>plate("brand-3-"+(i+1),name)),layout:"trio"},
      {title:"系列延展",text:"三套图均以方形画面为基础。品牌、主标题、主体商品和信息区之间的关系保持一致，换品类时再调整颜色和画面重心。",images:[add("display","商品详情长图或多款并排的货架展示")]}
    ]},
  {
    id:"maoyisheng",name:"茅以升 · 科学家精神",year:"",tag:"主题海报 · 展览",role:"个人创作 · 主题海报设计",
    lead:"用一张海报讲述一位科学家。",summary:"围绕茅以升与科学家精神完成主题海报创作并参展。作品关注人物、工程记忆与主题文字之间的关系。",cover:cover("茅以升科学家精神主题海报 · 完整原稿"),indexLabel:"茅以升",accent:"bridge",
    parts:[{title:"从人物主题到展览现场",text:"观看展览时，观众先从远处识别题目，走近后再阅读人物信息。将这两种距离放在一起，可以检验海报的识别度和文字层级。",images:[add("print","海报细节或印刷样张"),add("show","真实参展照片或展场整体效果")],layout:"pair"}]},
];

const architecture:Story[]=[
  {
    id:"high-rise",name:"常州高层综合体",year:"2021",tag:"高层建筑 · 综合体",role:"建筑设计 · 课程方案",extraTags:"高层设计 常州新北 三角地块",
    lead:"三角用地如何容纳办公、酒店与商业？",summary:"基地位于常州新北区金陵路与龙城大道交会处。方案把不同功能沿竖向组织，在高密度街区中，通过塔身的收放、围护结构与景观回应城市尺度。",cover:cover("01 · 城市视角与设计概况","tower-1"),
    stats:[["13,947 ㎡","规划用地"],["约 8 万㎡","地上建筑面积"],["约 2 万㎡","地下建筑面积"]],footnote:"面积来自课程设计任务书。展板按原版次序与比例呈现。",
    parts:[
      {title:"从场地形状推到标准层",text:"三角形地块限定了建筑朝向与入口。将体量变化和六组平面排在同一页，沿着核心筒向上对照，就能看到不同高度的外轮廓怎样改变室内可用空间。",images:[plate("tower-2","02 · 场地、形体生成、六组平面与竖向分析")]},
      {title:"把塔身拆开来看",text:"整体模型展示塔身与外围网格的关系。两张立面对照收分与展开，右下角的分层分析补充景观节点和交通组织。",images:[plate("tower-3","03 · 结构模型、立面、景观与交通分析"),add("model","原始模型细节、剖面图或补充渲染图")]},
      {title:"高清重排 · 形体生成",text:"把场地条件、体量变化、平面组合与塔身分析放在一起，便于连续比较。此处为辅助重排稿，原方案的比例与标注见上方三张 A3 展板。",images:[plate("tower-analysis","场地与高层形体分析 · 优化版")]}
    ]},
  {
    id:"visitor-center",name:"向野而生 · 游客服务中心",year:"2020",tag:"既有建筑 · 改造",role:"建筑设计 · 课程方案",extraTags:"自然之境 小黄山 旅游服务中心改造 向野而生",
    lead:"让入口建筑也成为观看山水的一段路。",summary:"小黄山景区入口有一座建于上世纪八十年代的临水框架建筑。原有四层、约 900 平方米。改造要同时容纳游客服务和文化展览，还要让视线不断回到水面。",cover:cover("游客服务中心 · 高清综合展板","visitor-new"),
    footnote:"保留五张原作图纸。优化稿用于展示版式，尺寸和建筑比例以原作为准。",
    parts:[
      {title:"从入口看向水面",text:"建筑一侧面对到达广场，另一侧贴近水面。将到达、参观与眺望串成连续的路径，游客可以在穿过展厅的同时逐渐看到湖面。",images:[plate("visitor-view","01 · 原作总览与改造任务")]},
      {title:"把前后两部分连成一条环线",text:"保留原有交通核心，在对角位置补充一处新的交通核。前后展厅由此形成连续的参观环路，斜向错层则把不同标高的视野打开。",images:[plate("visitor-site","02 · 体块生成、总平面与室内外视角")]},
      {title:"在每层平面上检查视线",text:"入口、展厅和楼梯围绕中庭展开。通过平面与错层剖面并置，逐层核对参观者如何转向、停留和继续上行。",images:[plate("visitor-plan","03 · 各层平面、分层关系与剖面")]},
      {title:"从屋面一直读到水边",text:"爆炸轴测把屋盖、楼板、结构和围护分层表达。最后回到整体透视剖面，观察挑檐、底层架空与滨水界面如何连接。",images:[plate("visitor-structure","04 · 爆炸轴测及四向立面"),plate("visitor-section","05 · 临水建筑透视剖面"),add("inside","室内视角高清渲染或模型照片")]},
      {title:"高清重排 · 从场地到剖面",text:"将场地生成、平面组织、围护结构与临水界面依次展开。最后把平面和空间生成放在同一张图上，对照动线与结构。",images:[plate("visitor-hd-2","02 · 场地与体量"),plate("visitor-hd-3","03 · 平面与剖面"),plate("visitor-hd-4","04 · 结构拆解与立面"),plate("visitor-hd-5","05 · 临水透视剖面")],layout:"pair"},
      {title:"形体和空间对照",text:"沿上部体量演变读到下方的平面与剖面，查看空间从体块到室内的变化。",images:[plate("visitor-analysis","形体生成与空间分析 · 综合优化稿")]}
    ]},
  {
    id:"vertical-garden",name:"空中庭院 · 智能建造",year:"2021",tag:"装配式住宅 · 竞赛",role:"建筑设计 · 高层住宅方案",extraTags:"空中花园住宅 智能营造",
    lead:"住进高层以后，还能不能有自己的院子？",summary:"把私人庭院带进每个居住单元，研究预制结构与自由布局如何共存。立面上反复出现的小屋轮廓，标识每一户和自然接触的位置。",cover:cover("庭院错落分布的住宅立面","courtyard-view"),
    parts:[
      {title:"固定结构，放开户内组合",text:"以竖向交通、支撑和梁架作为共同条件，再讨论居所盒子与庭院的相对位置。从庭院视角回看，居住空间的边界同时承担采光、眺望与私密要求。",images:[plate("courtyard-structure","庭院空间、结构原型、构件关系与组合方式")]},
      {title:"从一户看到整栋住宅",text:"单元里的庭院构成生活空间，叠合后又改变整栋建筑的开口和阴影。用近景与立面远景对照，检查个体居住品质与整体形象之间的关系。",images:[add("unit","单元平面、节点与构件装配细节"),add("render","庭院内部高清效果图")]}
    ]},
  {
    id:"future-garden",name:"未来花园",year:"2021",tag:"景观 · 造园设计",role:"成都公园城市国际花园季 · 造园竞赛方案",
    lead:"人在穿过花园时，何时第一次看见水中的圆？",summary:"把环形构筑物放在草丛和水面之间，借助材料缝隙与倒影组织游览视线。近看是枝条与光，退远后才看见完整的圆形与水中映像。",cover:cover("未来花园 · 景观效果与概念分析","garden-view"),
    parts:[
      {title:"用游览顺序表现时间",text:"从草丛边缘靠近，构筑物的孔隙逐渐显现。穿过环形开口时，背后的景物进入视野。水面反射和自然光的改变，让同一条路径在不同时刻呈现不同的层次。",images:[add("path","游线分析与植物配置原图"),add("detail","环形构筑物材料或模型细节")],layout:"pair"}
    ]},
  {
    id:"collective-housing",name:"青年居住社区",year:"2020",tag:"集合住宅 · 社区",role:"建筑设计 · 课程方案",extraTags:"集合住宅设计 青年公寓",
    lead:"把独处的空间留在屋内，把相遇的机会留在回家路上。",summary:"以常州高新区的青年人才与技术人员为主要居住人群。用小面积户型解决个人生活，再将公共走廊、活动节点和绿地串成社区网络。",cover:cover("青年社区 · 夜景鸟瞰与居住人群","homes-view"),
    parts:[
      {title:"从公共到私密的过渡",text:"总平面把城市道路、住区入口与内部步行联系放在一起。走廊串联活动节点，首层界面为等候、短暂停留和邻里交往提供空间。",images:[plate("homes-plan","使用人群、功能分区、总平面与走廊视角")]},
      {title:"25、40、60 平方米的不同生活",text:"从单人微型套房到可用家具分隔的居住单元，分别推敲睡眠、工作和活动的位置。部分户型把生活起居区调整为个人工作室，给居住与工作并存留出选择。",images:[plate("homes-units","三种面积下的户型平面与空间示意")]},
      {title:"从单元回到街道",text:"把单元组合放回建筑立面、公共廊道和沿街视角，观察住宅尺度与公共活动之间的衔接。",images:[plate("homes-section","立面、剖面与公共空间场景"),add("model","公共走廊模型或节点详图")]}
    ]},
  {
    id:"market-research",name:"创意市集与街区公共空间",year:"",tag:"建筑学 · 硕士研究",role:"空间行为与数字媒介研究",
    lead:"线上种草，怎样影响人在市集里的行走和停留？",summary:"以街区式商业建筑的外部空间为研究对象，从空间、事件与媒介三个角度观察创意市集，连接实地行为记录与线上体验表达。",cover:cover("市集实地记录、场地照片或研究封面"),indexLabel:"空间与行为",accent:"research",
    parts:[
      {title:"对照四处上海街区",text:"研究涉及苏河湾万象天地、洛克外滩源、上生·新所和前滩公园巷。现场观察关注入口、摊位和公共空间的位置关系，以及人群在哪里从通行转向驻留与交往。",images:[add("site","四个案例区位或总平面对照"),add("map","已做匿名处理的动线、停留点位图")],layout:"pair"},
      {title:"把现场观察与线上叙述放在一起",text:"结合现场调研和数字田野，整理社区平台笔记中的空间描述与情感表达。将线上提及的场景对应到具体地点，区分用户愿意分享的体验与现场实际发生的行为。",images:[add("method","研究框架或匿名化文本分析图表")]}
    ]}
];
export const bookOrder=["visitor-center","high-rise","collective-housing","vertical-garden","future-garden"];
export function bookNumber(id:string) {
  const n=bookOrder.indexOf(id);
  return n<0?"":String(n+1).padStart(2,"0");
}
export const creativeCases: CreativeCase[]=[
  ...platform.map(x=>({...x,field:"platform" as const})),
  ...independent.map(x=>({...x,field:"independent" as const})),
  ...operations.map(x=>({...x,field:"operations" as const})),
  ...visual.map(x=>({...x,field:"visual" as const})),
  ...[...bookOrder,"market-research"].map(id=>architecture.find(x=>x.id===id)!).map(x=>({...x,field:"architecture" as const}))
];
export const disciplineOf=(field:Discipline)=>disciplines.find(x=>x.key===field)!;
export const creativeById=(id:string)=>creativeCases.find(x=>x.id===id);
export const platesFor=(item:CreativeCase)=>[item.cover,...item.parts.flatMap(p=>p.images??[])];
export const fieldHref=(field:Discipline)=>"/portfolio?category="+encodeURIComponent(disciplineOf(field).label);
export function selectCreative(query:string, category:string) {
 const term=query.trim().toLowerCase();
 return creativeCases.filter(item=>{
  const group=disciplineOf(item.field);
  if (category!=="全部" && category!==group.label) return false;
  if (!term) return true;
  return [item.name,group.label,group.en,item.tag,item.year,item.role,item.lead,item.summary,item.extraTags,...item.parts.flatMap(p=>[p.title,p.text])].some(x=>x?.toLowerCase().includes(term));
 });
}
