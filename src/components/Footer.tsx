import Link from "next/link";
import { siteConfig } from "@/lib/config";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.logo}>
              Carmelia <span>Travels</span>
            </div>
            <p className={styles.tagline}>{siteConfig.tagline}</p>
          </div>

          <div>
            <div className={styles.heading}>Sitemap</div>
            <div className={styles.list}>
              <Link href="/packages">Packages</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact</Link>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>

          <div>
            <div className={styles.heading}>Contact</div>
            <div className={styles.list}>
              <span>{siteConfig.address.line1}</span>
              <span>{siteConfig.address.line2}</span>
              <a href={`tel:${siteConfig.whatsappNumber}`}>
                {siteConfig.phoneDisplay}
              </a>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Carmelia Travels, Kochi</span>
          <span>Planned locally, one WhatsApp chat at a time</span>
        </div>
      </div>
    </footer>
  );
}
