---
title: "2222解 Next.js App Router"
description: "用222解路由、服务端组件和静态生成如何协作。"
date: "2026-07-28"
tags: ["Next.js", "React", "前端"]
category: "前端工程"
published: true

---

App Router 的关键不是记住更多约定，而是把页面看成由文件系统描述的一棵树。每个目录对应一段 URL，每个 `page.tsx` 对应可以渲染的页面。

## 从路由开始