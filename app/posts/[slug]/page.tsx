import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { TableOfContents } from "@/components/table-of-contents";
import { formatDate } from "@/components/post-card";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { siteConfig } from "@/site.config";

export function generateStaticParams() { return getAllPosts().map((post) => ({ slug: post.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const post = getPostBySlug(slug); if (!post) return {}; return { title: post.title, description: post.description, openGraph: { title: post.title, description: post.description, type: "article", publishedTime: post.date, authors: [siteConfig.author.name] } }; }
function slugify(value: string) { return value.toLowerCase().trim().replace(/[^\w\u4e00-\u9fa5]+/g, "-").replace(/(^-|-$)/g, ""); }
export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const post = getPostBySlug(slug); if (!post) notFound(); return <article className="post"><header className="post-header"><p className="eyebrow">{post.category} · {formatDate(post.date)} · {post.readingTime} 分钟阅读</p><h1>{post.title}</h1><p className="lead">{post.description}</p><div className="tag-list">{post.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div></header><div className="post-layout"><TableOfContents /><div className="post-content"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={{ h2: ({ children }) => <h2 id={slugify(String(children))}>{children}</h2>, h3: ({ children }) => <h3 id={slugify(String(children))}>{children}</h3> }}>{post.content}</ReactMarkdown></div></div></article>; }
