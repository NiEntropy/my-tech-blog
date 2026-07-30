import { siteConfig } from "@/site.config";

export function Footer() {
  return <footer className="footer shell"><p>© {new Date().getFullYear()} {siteConfig.author.name}. 用心记录，持续学习。</p><div><a href={siteConfig.links.github} target="_blank" rel="noreferrer">GitHub</a><a href={siteConfig.links.x} target="_blank" rel="noreferrer">X</a></div></footer>;
}
