import styles from "./TestimonialCard.module.css";

export function TestimonialCard({
  quote,
  author,
}: {
  quote: string;
  author: string;
}) {
  return (
    <div className={styles.card}>
      <p className={styles.quote}>{quote}</p>
      <div className={styles.author}>{author}</div>
    </div>
  );
}
