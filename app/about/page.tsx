import { siteConfig } from "@/site.config";

export const metadata = { title: "关于" };

export default function AboutPage() {
  return <article className="page"><p className="eyebrow">ABOUT</p><h1>{siteConfig.author.name}</h1><p className="lead">{siteConfig.author.bio}</p><p>这个博客用于沉淀技术实践、解决问题的过程，以及值得反复推敲的想法。</p><p>欢迎通过 <a href={`mailto:${siteConfig.author.email}`}>{siteConfig.author.email}</a> 与我交流。</p></article>;
}
