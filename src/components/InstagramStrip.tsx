import { siteConfig } from "@/lib/config";
import styles from "./InstagramStrip.module.css";

export function InstagramStrip() {
  return (
    <div className={styles.wrap}>
      <div className={styles.fallback}>
        <p>
          Follow @{siteConfig.instagramHandle} for the latest trips, reels
          and traveller photos.
        </p>
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--gold"
        >
          View on Instagram
        </a>
      </div>
    </div>
  );
}
