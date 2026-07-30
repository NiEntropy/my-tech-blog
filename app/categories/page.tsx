import Link from "next/link";
import { getAllPosts, getCategories } from "@/lib/posts";

export const metadata = { title: "分类" };
export default function CategoriesPage() { const posts = getAllPosts(); return <section className="page"><p className="eyebrow">CATEGORIES</p><h1>分类</h1><div className="taxonomy-list">{getCategories().map((category) => <Link href={`/categories/${encodeURIComponent(category)}`} key={category}><span>{category}</span><small>{posts.filter((post) => post.category === category).length} 篇文章</small></Link>)}</div></section>; }
