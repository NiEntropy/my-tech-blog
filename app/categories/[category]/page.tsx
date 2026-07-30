import { notFound } from "next/navigation";
import { PostCard } from "@/components/post-card";
import { getAllPosts, getCategories } from "@/lib/posts";

export function generateStaticParams() { return getCategories().map((category) => ({ category })); }
export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) { const { category } = await params; const posts = getAllPosts().filter((post) => post.category === category); if (!posts.length) notFound(); return <section className="page"><p className="eyebrow">CATEGORY</p><h1>{category}</h1><div className="post-list">{posts.map((post) => <PostCard key={post.slug} post={post} />)}</div></section>; }
