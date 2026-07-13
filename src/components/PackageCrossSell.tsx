import type { TravelPackage } from "@/lib/types";
import { PackageTicket } from "./PackageTicket";
import styles from "./PackageCrossSell.module.css";

export function PackageCrossSell({
  packages,
  heading = "The trip this guide is about",
}: {
  packages: TravelPackage[];
  heading?: string;
}) {
  if (packages.length === 0) return null;

  return (
    <div className={styles.block}>
      <div className={styles.heading}>{heading}</div>
      <div className={styles.grid}>
        {packages.map((pkg) => (
          <PackageTicket key={pkg.slug} pkg={pkg} />
        ))}
      </div>
    </div>
  );
}
