import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { BlogPost, Gradient } from "./types";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");

function readPostFile(filename: string): BlogPost {
  const slug = filename.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    date: data.date,
    heroGradient: data.heroGradient as Gradient,
    relatedPackages: data.relatedPackages ?? [],
    seoTitle: data.seoTitle ?? data.title,
    seoDescription: data.seoDescription ?? data.excerpt,
    readingTimeMinutes: Math.ceil(readingTime(content).minutes),
    content,
  };
}

export function getAllPosts(): BlogPost[] {
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx"));
  return files
    .map(readPostFile)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return undefined;
  return readPostFile(`${slug}.mdx`);
}
