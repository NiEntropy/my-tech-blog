---
title: "从零理解 Next.js App Router"
description: "用一个清晰的心智模型，理解路由、服务端组件和静态生成如何协作。"
date: "2026-07-28"
tags: ["Next.js", "React", "前端"]
category: "前端工程"
published: true
---

App Router 的关键不是记住更多约定，而是把页面看成由文件系统描述的一棵树。每个目录对应一段 URL，每个 `page.tsx` 对应可以渲染的页面。

## 从路由开始

在 `app/posts/[slug]/page.tsx` 中，方括号表示动态片段。它让同一份页面模板能根据不同的文章 slug 渲染不同内容。

```tsx
export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  return <Article slug={slug} />;
}
```

这种结构很适合博客：URL 稳定，内容和展示逻辑分离，也能在构建阶段预先生成页面。

## 服务端组件的价值

默认情况下，App Router 中的组件运行在服务端。这意味着读取 Markdown 文件、查询数据和生成元信息不需要发送额外请求到浏览器。

### 什么时候使用客户端组件

只有需要浏览器交互时才添加 `"use client"`，例如主题切换或根据正文生成目录。边界越小，首屏 JavaScript 就越少。

## 一个实用的判断标准

如果代码需要事件处理器、状态或浏览器 API，它更可能属于客户端；否则先保持它为服务端组件。这个默认选择通常会带来更简单、更快的页面。
