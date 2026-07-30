import Link from "next/link";
import { siteConfig } from "@/site.config";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return <header className="site-header"><nav className="nav shell" aria-label="主导航"><Link href="/" className="brand">{siteConfig.name}</Link><div className="nav-links"><Link href="/categories">分类</Link><Link href="/tags">标签</Link><Link href="/about">关于</Link><ThemeToggle /></div></nav></header>;
}
