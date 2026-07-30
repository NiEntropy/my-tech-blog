import Link from "next/link";
import { getAllPosts, getTags } from "@/lib/posts";

export const metadata = { title: "标签" };
export default function TagsPage() { const posts = getAllPosts(); return <section className="page"><p className="eyebrow">TAGS</p><h1>标签</h1><div className="taxonomy-list">{getTags().map((tag) => <Link href={`/tags/${encodeURIComponent(tag)}`} key={tag}><span>#{tag}</span><small>{posts.filter((post) => post.tags.includes(tag)).length} 篇文章</small></Link>)}</div></section>; }
