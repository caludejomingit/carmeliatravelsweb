import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import styles from "./PostCard.module.css";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className={styles.card}>
      <div className={`${styles.hero} gradient-${post.heroGradient}`} />
      <div className={styles.body}>
        <div className={styles.meta}>
          {new Date(post.date).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}{" "}
          &middot; {post.readingTimeMinutes} min read
        </div>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <span className={styles.readMore}>Read more &rarr;</span>
      </div>
    </Link>
  );
}
