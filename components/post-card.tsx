import Link from "next/link";
import type { Post } from "@/lib/posts";

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "long", day: "numeric" }).format(new Date(date));
}

export function PostCard({ post }: { post: Post }) {
  return <article className="post-card"><p className="eyebrow">{post.category} · {formatDate(post.date)} · {post.readingTime} 分钟阅读</p><h2><Link href={`/posts/${post.slug}`}>{post.title}</Link></h2><p>{post.description}</p><div className="tag-list">{post.tags.map((tag) => <Link href={`/tags/${encodeURIComponent(tag)}`} key={tag}>#{tag}</Link>)}</div></article>;
}
