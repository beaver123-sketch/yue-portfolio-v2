# Yue Studio

张悦的个人作品集。首页、作品集、工具箱和关于页面运行在 Next.js 上。私人工作台留在原站，本站通过 /workspace 跳转。

## 维护

使用 Node.js 24，运行 npm install、npm run check 和 npm run build。npm run dev 启动开发环境。Vercel 的生产分支为 main。

- 作品目录与顺序由 lib/work-index.ts 管理，内容见 lib/product-cases.ts、lib/creative-cases.ts、lib/extended-work.ts 和 lib/studio-content.ts。
- public/plates 下的 full 和 small 分别存放大图和缩略图。原型位于 public/demos，由 lib/prototypes.ts 关联，在隔离的 iframe 中显示。
- /portfolio?edit=1 可登录配图管理。生产环境通过 PORTFOLIO_EDITOR_PASSWORD 配置随机管理口令（至少 24 字符），登录 8 小时后失效。口令只保存在 Vercel 环境变量中。轮换后重新部署生效。
- 上传功能需要为项目连接公开的 Vercel Blob 存储，配置 BLOB_READ_WRITE_TOKEN。上传的图片对访客公开，只上传已经脱敏、适合展示的材料。移除替换图后恢复内置图。
- 不要提交环境变量、个人档案、工作台数据或原始资料包。
