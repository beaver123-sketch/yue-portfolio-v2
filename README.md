# Yue Studio

张悦的个人作品集。首页、作品集、工具箱和关于页面运行在 Next.js 上。私人工作台留在原站，本站通过 /workspace 跳转。

## 维护

使用 Node.js 24，运行 npm install、npm run check 和 npm run build。npm run dev 启动开发环境。Vercel 的生产分支为 main。

- 作品目录与顺序由 lib/work-index.ts 管理，内容见 lib/product-cases.ts、lib/creative-cases.ts、lib/extended-work.ts 和 lib/studio-content.ts。
- public/plates 下的 full 和 small 分别存放大图和缩略图。原型位于 public/demos，由 lib/prototypes.ts 关联，在隔离的 iframe 中显示。
- 各页底部的「访问管理」链接到 /portfolio?edit=visits 。未登录时输入管理口令，已登录时直接查看记录。配图管理入口为 /portfolio?edit=1 。两处共用登录，8 小时后失效。生产环境 PORTFOLIO_EDITOR_PASSWORD 仅保存 scrypt 校验值。格式为 scrypt:<32 位十六进制盐>:<64 位十六进制摘要>，以盐的字符串作为 Node.js scryptSync 第二个参数，输出 32 字节。修改后重新部署，已有登录随之失效。
- VISIT_DATA_KEY 是独立的随机 32 字节密钥，以 64 位小写十六进制保存在服务端。更换管理口令时保留此密钥，否则之前的加密记录将无法解密。密钥及口令均不可提交。
- 管理区时钟的金点表示本浏览器上次查看后有新访问，关闭记录窗口即标为已读。展示近 30 天记录，按同一浏览器的活动时间合并，间隔达到 30 分钟另计。访问次数不代表独立访客人数。
- 默认仅统计时间和入口。访客同意详细统计后才记录 IP、估算地区、设备、浏览作品及回访状态，可在页脚调整。遵循 GPC 和 DNT。列表 IP 默认打码，管理登录后可单条展开。管理访问、常见爬虫和内嵌预览不计入。
- Blob 的 visits-v2/ 标记使用 AES-256-GCM 加密，保留 30 天，兼容读取 visits-v1/ 的旧匿名记录。
- 上传功能需要为项目连接公开的 Vercel Blob 存储，配置 BLOB_READ_WRITE_TOKEN。上传的图片对访客公开，只上传已经脱敏、适合展示的材料。移除替换图后恢复内置图。
- 不要提交环境变量、个人档案、工作台数据或原始资料包。

## 在对话中继续更新

正式站 https://yue-portfolio-v2.vercel.app/portfolio

源码仓库 https://github.com/beaver123-sketch/yue-portfolio-v2

可以把下面这段话发到新对话中，并附上修改说明或截图。

> 继续优化 Yue Studio 新版作品集。先读取 beaver123-sketch/yue-portfolio-v2 的 main 分支，比较我提供的压缩包与线上版本，只改本次指定内容，保留其余更新。完成后检查目录、详情、图片与原型，提交到 main 并核实正式站。若当前对话没有仓库权限，先基于我上传的源码包修改并返回新版压缩包。

### 内容入口

| 需要修改的部分 | 文件 |
| --- | --- |
| 首页精选和工具箱 | app/page.tsx、lib/studio-content.ts |
| 作品分类、优先级、关键词检索 | lib/work-index.ts |
| 代表作品卡片与图表 | components/work-index.tsx、app/work-index.css |
| 商城、礼物案例及图表 | lib/product-cases.ts、components/product-portfolio.tsx、components/case-exhibits.tsx |
| 运营、视觉与建筑案例 | lib/creative-cases.ts、components/creative-portfolio.tsx |
| 平台功能与独立项目 | lib/extended-work.ts、lib/studio-content.ts |
| 项目配图与交互演示 | lib/photo-registry.ts、lib/prototypes.ts、public/plates、public/demos |

本地预览使用 Node.js 24，解压后在 package.json 所在目录依次运行 npm install 和 npm run dev，打开 http://localhost:3000/portfolio 。没有生产环境变量也能浏览内置图片和原型。上传后的云端图片独立保存在 Blob，源码归档不含云端数据、私密工作台、管理口令、依赖目录或构建缓存。

## Beaver 研究站

- 独立首页 https://yue-portfolio-v2.vercel.app/beaver
- 竞品地图 https://yue-portfolio-v2.vercel.app/beaver/competitors
- 作品集案例 https://yue-portfolio-v2.vercel.app/portfolio/beaver

集成版本来自 beaver123-sketch/beaver-embodied-ai 的 dev 分支，原始提交为 12b17f731d8a6db81cefe5e026b73d09f620820f。页面位于 app/beaver，交互组件位于 components/beaver，竞品内容位于 lib/beaver/competitor-data.ts。研究站和作品集在此仓库一起部署。原仓库的后续变更需要单独合并。部分官方产品图片从原站引用，加载失败时使用内置示意图。

独立项目封面由 components/project-brand.tsx 和 app/work-index.css 维护，管理页上传的自定义封面优先显示。
