import { notFound } from "next/navigation";
import { PostCard } from "@/components/post-card";
import { getAllPosts, getTags } from "@/lib/posts";

export function generateStaticParams() { return getTags().map((tag) => ({ tag })); }
export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) { const { tag } = await params; const posts = getAllPosts().filter((post) => post.tags.includes(tag)); if (!posts.length) notFound(); return <section className="page"><p className="eyebrow">TAG</p><h1>#{tag}</h1><div className="post-list">{posts.map((post) => <PostCard key={post.slug} post={post} />)}</div></section>; }
