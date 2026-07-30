"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string; level: number };

export function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  useEffect(() => {
    setHeadings(Array.from(document.querySelectorAll(".post-content h2, .post-content h3")).map((node) => ({ id: node.id, text: node.textContent ?? "", level: Number(node.tagName[1]) })));
  }, []);
  if (!headings.length) return null;
  return <aside className="toc"><p>目录</p><ol>{headings.map((heading) => <li className={heading.level === 3 ? "nested" : ""} key={heading.id}><a href={`#${heading.id}`}>{heading.text}</a></li>)}</ol></aside>;
}
