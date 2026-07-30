import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export type PostFrontmatter = {
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: string;
  published: boolean;
};

export type Post = PostFrontmatter & {
  slug: string;
  content: string;
  readingTime: number;
};

function getReadingTime(content: string) {
  const words = content.replace(/[#*_`~\[\]()]/g, " ").trim().split(/\s+/).filter(Boolean);
  return Math.max(1, Math.ceil(words.length / 220));
}

function readPost(fileName: string): Post {
  const slug = fileName.replace(/\.mdx?$/, "");
  const source = fs.readFileSync(path.join(postsDirectory, fileName), "utf8");
  const { data, content } = matter(source);
  const frontmatter = data as PostFrontmatter;

  return {
    ...frontmatter,
    tags: frontmatter.tags ?? [],
    slug,
    content,
    readingTime: getReadingTime(content),
  };
}

export function getAllPosts() {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => /\.mdx?$/.test(fileName))
    .map(readPost)
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string) {
  const candidates = [`${slug}.md`, `${slug}.mdx`];
  const fileName = candidates.find((candidate) => fs.existsSync(path.join(postsDirectory, candidate)));
  if (!fileName) return undefined;
  const post = readPost(fileName);
  return post.published ? post : undefined;
}

export function getCategories() {
  return [...new Set(getAllPosts().map((post) => post.category))].sort();
}

export function getTags() {
  return [...new Set(getAllPosts().flatMap((post) => post.tags))].sort();
}
