import Link from "next/link";
import type { TravelPackage } from "@/lib/types";
import styles from "./PackageTicket.module.css";

export function PackageTicket({ pkg }: { pkg: TravelPackage }) {
  return (
    <article className={styles.ticket}>
      <Link href={`/packages/${pkg.slug}`}>
        <div className={`${styles.header} gradient-${pkg.gradient}`}>
          <span className={styles.tag}>{pkg.tag}</span>
        </div>
      </Link>

      <div className={styles.info}>
        <h3 className={styles.name}>
          <Link href={`/packages/${pkg.slug}`}>{pkg.name}</Link>
        </h3>
        <div className={styles.route}>
          {pkg.location} · {pkg.durationDays}D/{pkg.durationNights}N
        </div>
        <p className={styles.desc}>{pkg.shortDescription}</p>
      </div>

      <div className={styles.perforation} aria-hidden="true">
        <span className={`${styles.notch} ${styles.notchLeft}`} />
        <span className={`${styles.notch} ${styles.notchRight}`} />
      </div>

      <div className={styles.stub}>
        <div className={styles.price}>
          <span className={styles.amount}>
            {pkg.priceIsFrom ? "From " : ""}
            &#8377;{pkg.price.toLocaleString("en-IN")}
          </span>
          <span className={styles.unit}>{pkg.priceUnit}</span>
        </div>
        <Link href={`/packages/${pkg.slug}`} className={styles.cta}>
          View trip &rarr;
        </Link>
      </div>
    </article>
  );
}
