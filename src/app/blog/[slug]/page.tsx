import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { getPackagesBySlugs } from "@/lib/packages";
import { PackageCrossSell } from "@/components/PackageCrossSell";
import { siteConfig } from "@/lib/config";
import styles from "./page.module.css";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      type: "article",
      publishedTime: post.date,
    },
  };
}

function splitAtFirstHeading(content: string) {
  const idx = content.indexOf("\n## ");
  if (idx === -1) return { intro: content, rest: "" };
  return { intro: content.slice(0, idx), rest: content.slice(idx + 1) };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedPackages = getPackagesBySlugs(post.relatedPackages);
  const { intro, rest } = splitAtFirstHeading(post.content);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={`${styles.heroBand} gradient-${post.heroGradient}`}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blog">Blog</Link>
          </div>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            {new Date(post.date).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            &middot; {post.readingTimeMinutes} min read
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.articleWrap}>
          <article className={styles.article}>
            <div className={styles.prose}>
              <MDXRemote source={intro} />
            </div>

            {relatedPackages.length > 0 && (
              <PackageCrossSell
                packages={relatedPackages.slice(0, 1)}
                heading="Planning this trip?"
              />
            )}

            {rest && (
              <div className={styles.prose}>
                <MDXRemote source={rest} />
              </div>
            )}

            {relatedPackages.length > 0 && (
              <PackageCrossSell
                packages={relatedPackages}
                heading="Ready to book?"
              />
            )}
          </article>
        </div>
      </div>
    </>
  );
}
