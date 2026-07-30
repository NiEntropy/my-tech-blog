import { PostCard } from "@/components/post-card";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/site.config";

export default function HomePage() {
  const posts = getAllPosts();
  return <><section className="hero"><p className="eyebrow">HELLO, WORLD</p><h1>把复杂的问题，写成清晰的答案。</h1><p>{siteConfig.description} 这里分享工程实践、工具与技术思考。</p></section><section aria-labelledby="latest"><div className="section-heading"><h2 id="latest">最新文章</h2><span>{posts.length} 篇</span></div><div className="post-list">{posts.map((post) => <PostCard post={post} key={post.slug} />)}</div></section></>;
}
