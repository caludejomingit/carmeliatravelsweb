import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPackages, getPackageBySlug, getPackagesBySlugs } from "@/lib/packages";
import { getPostBySlug } from "@/lib/posts";
import { buildWhatsAppLink, packageWhatsAppMessage } from "@/lib/whatsapp";
import { RouteTimeline } from "@/components/RouteTimeline";
import { PackageTicket } from "@/components/PackageTicket";
import { EnquiryModal } from "@/components/EnquiryModal";
import { SetWhatsAppContext } from "@/components/WhatsAppMessageContext";
import styles from "./page.module.css";

interface PackagePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPackages().map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: PackagePageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};

  const title = `${pkg.name} — ${pkg.durationDays}D/${pkg.durationNights}N ${pkg.tag} Package`;
  const description = `${pkg.shortDescription} From ₹${pkg.price.toLocaleString("en-IN")} ${pkg.priceUnit}. ${pkg.stayType}, ${pkg.transport}.`;

  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function PackagePage({ params }: PackagePageProps) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const waMessage = packageWhatsAppMessage(pkg.name, pkg.price, pkg.priceUnit);
  const relatedPosts = pkg.relatedPosts
    .map((postSlug) => getPostBySlug(postSlug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  const relatedPackages = getPackagesBySlugs(
    getAllPackages()
      .filter(
        (p) =>
          p.slug !== pkg.slug && p.destinationCategory === pkg.destinationCategory
      )
      .slice(0, 3)
      .map((p) => p.slug)
  );

  return (
    <>
      <SetWhatsAppContext message={waMessage} />

      <div className={`${styles.heroBand} gradient-${pkg.gradient}`}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/packages">Packages</Link>
            <span>/</span>
            <span>{pkg.name}</span>
          </div>
          <span className={styles.heroTag}>{pkg.tag}</span>
          <h1 className={styles.heroTitle}>{pkg.name}</h1>
          <p className={styles.heroLocation}>{pkg.location}</p>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          <div>
            <div className={styles.glanceBar}>
              <span className={styles.glanceItem}>{pkg.tag}</span>
              <span className={styles.glanceItem}>
                {pkg.durationDays}D/{pkg.durationNights}N
              </span>
              <span className={styles.glanceItem}>{pkg.groupSize}</span>
              <span className={styles.glanceItem}>{pkg.stayType}</span>
            </div>

            <div className={styles.pdfButton}>
              <a href={`/api/itinerary/${pkg.slug}`} className="btn btn--outline">
                Download itinerary (PDF)
              </a>
            </div>

            <div className={styles.sectionBlock}>
              <h2>Day by day</h2>
              <RouteTimeline itinerary={pkg.itinerary} />
            </div>

            <div className={styles.sectionBlock}>
              <h2>What&apos;s included</h2>
              <div className={styles.inclusionsGrid}>
                <div>
                  <h3>Inclusions</h3>
                  <ul>
                    {pkg.inclusions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.exclusionsGrid}>
                  <h3>Exclusions</h3>
                  <ul>
                    {pkg.exclusions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <h2>Gallery</h2>
              <div className={styles.gallery}>
                {pkg.gallery.map((item, i) => (
                  <div
                    key={i}
                    className={`${styles.galleryTile} gradient-${item.gradient}`}
                  >
                    {item.caption}
                  </div>
                ))}
              </div>
            </div>

            {relatedPosts.length > 0 && (
              <div className={styles.sectionBlock}>
                <h2>Related reading</h2>
                <div className={styles.relatedReading}>
                  {relatedPosts.map((post) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`}>
                      {post.title} &rarr;
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.sidebarHeader}>
              <div className={styles.sidebarPrice}>
                {pkg.priceIsFrom ? "From " : ""}
                &#8377;{pkg.price.toLocaleString("en-IN")}
              </div>
              <div className={styles.sidebarUnit}>{pkg.priceUnit}</div>
            </div>

            <div className={styles.perforation} aria-hidden="true">
              <span className={`${styles.notch} ${styles.notchLeft}`} />
              <span className={`${styles.notch} ${styles.notchRight}`} />
            </div>

            <div className={styles.sidebarDetails}>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Duration</span>
                <span className={styles.detailValue}>
                  {pkg.durationDays}D/{pkg.durationNights}N
                </span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Stay type</span>
                <span className={styles.detailValue}>{pkg.stayType}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Transport</span>
                <span className={styles.detailValue}>{pkg.transport}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Meals</span>
                <span className={styles.detailValue}>{pkg.meals}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Group size</span>
                <span className={styles.detailValue}>{pkg.groupSize}</span>
              </div>
            </div>

            <div className={styles.sidebarActions}>
              <a
                href={buildWhatsAppLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp btn--block"
              >
                Get quote on WhatsApp
              </a>
              <EnquiryModal
                triggerLabel="Enquire on this trip"
                initialInterest={pkg.name}
                source={`Package: ${pkg.name}`}
              />
            </div>
          </aside>
        </div>

        {relatedPackages.length > 0 && (
          <div className={styles.relatedSection}>
            <h2 className="section-heading">You might also like</h2>
            <div className={styles.relatedGrid}>
              {relatedPackages.map((related) => (
                <PackageTicket key={related.slug} pkg={related} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
