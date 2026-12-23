<!--
 * @Author: shushiqi shushiqi@users.noreply.github.com
 * @Date: 2026-12-23 20:34:46
 * @LastEditors: shushiqi shushiqi@users.noreply.github.com
 * @LastEditTime: 2026-12-23 21:52:41
 * @FilePath: \personal-homepage\README.md
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->

## 个人开发者主页

## 本地开发

环境要求：Node.js `>= 20.19` 或 `>= 22.12`（推荐 Node 22）。

```bash
npm install
npm run dev      # 开发预览，默认 http://localhost:5173
npm run build    # 类型检查 + 生产构建，输出到 dist/
npm run preview  # 预览生产构建
```

## 页面

- `/`：个人主页（简介、Currently、Selected Projects、About、Contact）
- `/blog`：历史博客占位页（Hash 路由下访问 `/#/blog`）

页脚的 `Old Blog` 是历史博客入口。未来的 Markdown 文章统一放在 `src/content/blog/`。

## 部署

将代码推送到 `main` 分支，并在仓库 **Settings → Pages** 中把 **Source** 设为 **GitHub Actions**，工作流会自动构建并发布到 GitHub Pages。

## 详细文档

项目结构、内容修改、路由与 base 配置、完整部署步骤及 Markdown 博客迁移约定见 [description.md](./description.md)。
