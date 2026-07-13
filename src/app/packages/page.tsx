import type { Metadata } from "next";
import { filterPackages } from "@/lib/packages";
import type {
  BudgetBucket,
  DestinationCategory,
  DurationBucket,
  TravelPackage,
  TripType,
} from "@/lib/types";
import { PackageTicket } from "@/components/PackageTicket";
import { PackageFilters } from "@/components/PackageFilters";
import { SortControl } from "@/components/SortControl";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kerala, South India & International Tour Packages",
  description:
    "Browse Carmelia Travels' Kerala, South India and international tour packages. Filter by trip type, duration and budget — every package shows a real price.",
};

function parseParam(param?: string | string[]): string[] {
  if (!param) return [];
  const value = Array.isArray(param) ? param[0] : param;
  return value.split(",").filter(Boolean);
}

function sortPackages(packages: TravelPackage[], sort?: string) {
  const sorted = [...packages];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "duration-asc":
      return sorted.sort((a, b) => a.durationDays - b.durationDays);
    default:
      return sorted.sort((a, b) => {
        if (a.tag === "Bestseller" && b.tag !== "Bestseller") return -1;
        if (b.tag === "Bestseller" && a.tag !== "Bestseller") return 1;
        return 0;
      });
  }
}

interface PackagesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PackagesPage({ searchParams }: PackagesPageProps) {
  const sp = await searchParams;

  const filters = {
    destination: parseParam(sp.destination) as DestinationCategory[],
    tripType: parseParam(sp.type) as TripType[],
    duration: parseParam(sp.duration) as DurationBucket[],
    budget: parseParam(sp.budget) as BudgetBucket[],
  };

  const filtered = filterPackages(filters);
  const sortValue = Array.isArray(sp.sort) ? sp.sort[0] : sp.sort;
  const results = sortPackages(filtered, sortValue);

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1>All packages</h1>
          <p>
            Kerala, South India and international trips — honeymoon, family,
            group, pilgrimage and adventure. Every price shown is real, no
            &quot;contact for pricing&quot;.
          </p>
        </div>
      </section>

      <div className="container">
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <PackageFilters />
          </aside>

          <div>
            <div className={styles.resultsBar}>
              <span className={styles.count}>
                {results.length} {results.length === 1 ? "package" : "packages"} found
              </span>
              <SortControl />
            </div>

            {results.length === 0 ? (
              <div className={styles.empty}>
                <p>
                  No packages match those filters yet. Try clearing one and
                  we&apos;ll also plan a custom trip if nothing here fits —
                  message us on WhatsApp.
                </p>
              </div>
            ) : (
              <div className={styles.grid}>
                {results.map((pkg) => (
                  <PackageTicket key={pkg.slug} pkg={pkg} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
