# Personal Homepage

Shiqi 的个人开发者主页。极简、文字优先、白底单栏，参考 [antfu.me](https://antfu.me/) 的气质，但保持自己的内容与节奏。

当前包含：

- 个人简介、Currently、三个代表性项目、About、Contact
- 页脚低调的 `Old Blog` 入口
- `/blog` 历史博客占位页（暂不展示虚构文章）
- 面向未来 Markdown 博客迁移的目录与路由预留

## 技术栈

- Vue 3（全部使用 `<script setup>` / Composition API）
- Vite 8 + TypeScript
- Vue Router 4（Hash 模式）
- 原生 CSS（CSS 变量 + 组件 scoped 样式），无 UI 组件库、无 CSS 框架
- GitHub Pages（GitHub Actions 自动部署）

运行时依赖只有 `vue` 和 `vue-router`；开发依赖只有 Vite、Vue 插件、TypeScript 与 `vue-tsc`。

## 本地开发

环境要求：Node.js `>= 20.19` 或 `>= 22.12`（Vite 8 的要求，推荐 Node 22）。

```bash
npm install
npm run dev       # 本地开发，默认 http://localhost:5173
npm run build     # 类型检查 + 生产构建，输出到 dist/
npm run preview   # 预览生产构建
```

## 目录结构

```text
personal-homepage/
├─ .github/
│  └─ workflows/
│     └─ deploy.yml          # GitHub Pages 自动部署工作流
├─ public/
│  ├─ .nojekyll              # 跳过 Jekyll 处理
│  └─ favicon.svg            # 极简 S. 站点图标
├─ src/
│  ├─ assets/                # 预留：图片等静态资源（当前为空）
│  ├─ components/
│  │  ├─ Header.vue          # 顶部导航（Home / Projects / About / GitHub）
│  │  ├─ Footer.vue          # 页脚与 Old Blog 入口
│  │  ├─ ProjectItem.vue     # 单个项目条目
│  │  └─ IconGitHub.vue      # GitHub 小图标
│  ├─ content/
│  │  └─ blog/               # 预留：未来的 Markdown 文章目录（当前为空）
│  ├─ data/
│  │  └─ projects.ts         # 三个项目的名称、简介、技术栈、仓库地址
│  ├─ router/
│  │  └─ index.ts            # 路由、标题与滚动行为
│  ├─ styles/
│  │  └─ global.css          # 设计变量、reset、容器、可访问性样式
│  ├─ views/
│  │  ├─ Home.vue            # 首页
│  │  └─ Blog.vue            # /blog 占位页
│  ├─ App.vue                # 页面外壳（Header / RouterView / Footer）
│  ├─ main.ts                # 应用入口
│  └─ vite-env.d.ts          # Vite 类型声明
├─ index.html
├─ package.json
├─ package-lock.json
├─ tsconfig.json
├─ vite.config.ts            # Vite base 规范化与插件配置
├─ .gitignore
└─ README.md
```

## 修改内容

- **项目列表**：编辑 `src/data/projects.ts`，按数组顺序渲染；每项包含 `name`、`description`、`descriptionZh`、`stack`、`url`。
- **首页文案**：位于 `src/views/Home.vue` 的模板中；`Currently` 列表是同文件顶部的 `currently` 数组。
- **GitHub / Email**：位于 `src/views/Home.vue` 的 Contact 区块（`2363811854@qq.com` 为 `mailto:` 链接），以及 `Header.vue` 中的 GitHub 图标链接。
- **配色与宽度**：集中在 `src/styles/global.css` 顶部的 CSS 变量：`--bg`、`--text`、`--muted`、`--line`、`--accent`、`--content-width: 740px` 等。
- **页面标题**：位于 `src/router/index.ts` 的路由 `meta.title`。

## 路由说明

| 逻辑路由 | 页面 | 线上地址（项目站点示例） |
| --- | --- | --- |
| `/` | 个人主页 | `https://<user>.github.io/<repo>/` |
| `/blog` | 历史博客占位页 | `https://<user>.github.io/<repo>/#/blog` |

路由使用 `createWebHashHistory(import.meta.env.BASE_URL)`（Hash 模式）。所有页面都从同一个 `index.html` 进入，因此刷新 `/#/blog` 或直接打开该地址都不会出现 GitHub Pages 的 404；未知路由会重定向回首页。`/blog` 仍是路由表中的独立页面记录，后续迁移文章时无需改动导航结构。

## 后续 Markdown 博客迁移约定

当前阶段**没有**实现文章列表、Markdown 解析或文章详情，只预留了以下扩展点：

1. **统一存放位置**：未来的文章全部放到 `src/content/blog/`，例如 `src/content/blog/hello-vue.md`；文件名即 slug（`hello-vue` → `/blog/hello-vue`）。
2. **Frontmatter 约定**：每篇文章头部使用 YAML Frontmatter 管理元信息：

   ```md
   ---
   title: 文章标题
   date: 2026-12-23
   description: 一句话摘要
   tags: [Vue, AI]
   ---

   正文……
   ```

3. **自动生成列表**：后续可用 Vite 的 `import.meta.glob('../content/blog/*.md', ...)` 在构建时读取文章与 Frontmatter，按日期倒序生成列表；不以前缀 `_` 开头的文件可视为文章（如 `_draft.md` 可跳过）。
4. **详情路由**：`src/router/index.ts` 中已留好 `/blog/:slug` 的注释位置。迁移时新增 `src/views/BlogPost.vue`，并取消该路由注释即可。
5. **正文渲染与代码高亮**：到迁移阶段再按需引入 Markdown 解析与代码高亮依赖（例如 `markdown-it` + `shiki`），避免现在为空目录提前增加体积和复杂度。
6. **占位页替换**：将 `src/views/Blog.vue` 的占位内容替换为文章列表即可，顶部导航与页脚 `Old Blog` 入口无需改动。

## GitHub Pages 部署

仓库已包含 `.github/workflows/deploy.yml`，使用 GitHub 官方 Pages Actions 自动构建并部署 `dist/`。

### 部署步骤

1. 在 GitHub 创建仓库，例如 `shushiqi/personal-homepage`。如果仓库名为 `shushiqi.github.io`，则部署为个人站点，二者都无需改代码。
2. 将本项目推送到 `main` 分支（`package-lock.json` 需要一并提交，工作流使用 `npm ci`）：

   ```bash
   git init
   git add .
   git commit -m "feat: create personal homepage"
   git branch -M main
   git remote add origin https://github.com/shushiqi/personal-homepage.git
   git push -u origin main
   ```

3. 打开仓库 **Settings → Pages → Build and deployment**，将 **Source** 设为 **GitHub Actions**。
4. 推送到 `main` 后，工作流会自动运行（也可以在 **Actions → Deploy to GitHub Pages → Run workflow** 手动触发）：
   - `npm ci` 安装锁定版本的依赖
   - `npm run build` 执行类型检查并构建
   - 上传 `dist/` 并部署到 GitHub Pages
5. 部署完成后，在 Actions 的运行结果或 Pages 设置中查看地址：
   - 项目站点：`https://<user>.github.io/<repo>/`
   - 用户站点（仓库名 `<user>.github.io`）：`https://<user>.github.io/`
   - 历史博客入口：在上述地址后加 `#/blog`

> 如果默认分支是 `master` 而不是 `main`，请同步修改 `.github/workflows/deploy.yml` 中 `on.push.branches`。

### base 路径是如何处理的

- `vite.config.ts` 读取 `VITE_BASE_PATH`，并规范化为 `/` 或 `/<path>/`；未设置时为 `/`。
- 工作流中的 `actions/configure-pages` 会输出当前站点的 `base_path`：
  - 项目站点输出 `/personal-homepage`，构建时得到 `/personal-homepage/`；
  - 用户站点输出为空，规范化后仍是 `/`。
- 因此切换到 `shushiqi.github.io` 仓库或自定义域名时，不需要手动改 `base`。

本地模拟项目站点构建（可选）：

```bash
# macOS / Linux
VITE_BASE_PATH=/personal-homepage/ npm run build
npm run preview

# Windows PowerShell
$env:VITE_BASE_PATH="/personal-homepage/"
npm run build
npm run preview
```

Windows Git Bash 下如果遇到路径被自动转换，可写成 `VITE_BASE_PATH=personal-homepage npm run build`（配置会自动补齐首尾斜杠）。

### 为什么没有 `404.html`

站点使用 Hash 路由，`/blog` 对应的真实 URL 是 `/#/blog`，请求始终落在 `index.html`，不需要依赖 `404.html` 回退，也不会在刷新子路由时 404。`public/.nojekyll` 会随构建产物一起发布，兼容手动把 `dist/` 发布到 `gh-pages` 分支的方式。
