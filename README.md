# 我的技术博客

基于 Next.js App Router 与 Markdown 的中文技术博客模板，适合在 Vercel 上静态部署。

## 本地运行

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`。生产构建使用：

```bash
npm run build
```

## 新增文章

在 `content/posts/` 中创建一个 `.md` 文件；文件名会成为文章 URL 的 slug，例如 `my-post.md` 对应 `/posts/my-post`。

```md
---
title: "文章标题"
description: "一句话摘要"
date: "2026-07-30"
tags: ["标签一", "标签二"]
category: "分类名称"
published: true
---

正文使用 Markdown 编写。
```

`published: false` 的文章不会生成到公开站点。

## 配置与部署

- 在 `site.config.ts` 中修改站点名称、作者资料、站点 URL 与社交链接。
- 将项目推送到 GitHub 后，导入 [Vercel](https://vercel.com/new)；Vercel 会自动识别 Next.js 并在每次提交后重新部署。
- 部署后把 `site.config.ts` 中的 `url` 改为实际域名，以生成正确的 SEO 元数据。
