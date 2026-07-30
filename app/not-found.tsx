import Link from "next/link";
export default function NotFound() { return <section className="not-found"><p className="eyebrow">404</p><h1>这个页面不存在。</h1><p>它可能已被移动，或者从未存在过。</p><Link className="button" href="/">返回首页</Link></section>; }
