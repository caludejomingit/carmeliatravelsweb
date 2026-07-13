import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kerala Travel Guides & Tips",
  description:
    "Practical Kerala travel guides from Carmelia Travels — best time to visit, houseboat inclusions, honeymoon planning, airport transfers and pilgrimage guides.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1>Travel guides</h1>
          <p>
            Practical, honest notes on planning a Kerala trip — written from
            actually running these trips, not scraped from elsewhere.
          </p>
        </div>
      </section>

      <div className="container">
        <div className={styles.grid}>
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </>
  );
}
