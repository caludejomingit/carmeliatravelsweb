import Link from "next/link";
import { getFeaturedPackages } from "@/lib/packages";
import { siteConfig } from "@/lib/config";
import { PackageTicket } from "@/components/PackageTicket";
import { TestimonialCard } from "@/components/TestimonialCard";
import { InstagramStrip } from "@/components/InstagramStrip";
import { QuickQuoteProvider } from "@/components/QuickQuoteContext";
import { HeroQuickQuote } from "@/components/HeroQuickQuote";
import { HomeEnquirySection } from "@/components/HomeEnquirySection";
import styles from "./page.module.css";

const whyCarmelia = [
  {
    title: "Local expertise",
    body: "We're based in Kochi and plan every itinerary around routes and stays we actually know — not a catalogue copied from elsewhere.",
  },
  {
    title: "Direct WhatsApp access",
    body: "Talk to a real person planning your trip, not a ticket queue. Questions get answered the same day.",
  },
  {
    title: "Flexible itineraries",
    body: "Every package here is a starting point. Swap a day, extend a stay, or combine two trips — we'll requote it.",
  },
  {
    title: "Transparent pricing",
    body: "Every price you see is real, not a placeholder. What's included and excluded is spelled out before you book.",
  },
];

const testimonials = [
  {
    quote:
      "Planned our Munnar-Alleppey trip in one WhatsApp conversation. Everything matched what was promised, no surprises at checkout.",
    author: "Anjali & Rohit, Bengaluru",
  },
  {
    quote:
      "We were a group of 14 for a family trip and Carmelia handled the whole thing — rooms, cabs, even a last-minute date change.",
    author: "The Menon Family, Kochi",
  },
  {
    quote:
      "Booked the Sabarimala package for my father's first pilgrimage. The team was patient with every question we had.",
    author: "Suresh Kumar, Chennai",
  },
];

export default function Home() {
  const featured = getFeaturedPackages(3);

  return (
    <QuickQuoteProvider>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>Kochi &middot; Kerala &middot; India &middot; Beyond</span>
            <h1 className={styles.headline}>
              Kerala trips planned like a local would plan them
            </h1>
            <p className={styles.subcopy}>
              Hills, backwaters, pilgrimages and international getaways —
              {" "}{siteConfig.name} builds itineraries around a WhatsApp
              conversation, not a call centre. Tell us what you&apos;re after
              and we&apos;ll quote it honestly.
            </p>
          </div>

          <HeroQuickQuote />

          <div className={styles.trustStrip}>
            <span>
              <strong>{siteConfig.trustStrip.tripsPlanned}</strong>
            </span>
            <span>
              <strong>{siteConfig.trustStrip.googleRating}</strong>
            </span>
            <span>
              <strong>{siteConfig.trustStrip.replyTime}</strong>
            </span>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <span className="eyebrow">Featured trips</span>
              <h2 className="section-heading">Where people are headed right now</h2>
            </div>
            <Link href="/packages" className={styles.viewAll}>
              View all packages &rarr;
            </Link>
          </div>

          <div className={styles.grid3}>
            {featured.map((pkg) => (
              <PackageTicket key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <span className="eyebrow">Why Carmelia</span>
          <h2 className="section-heading">Planned by people who&apos;ll actually reply</h2>
          <div className={styles.whyGrid}>
            {whyCarmelia.map((item, i) => (
              <div key={item.title} className={styles.whyCard}>
                <div className={styles.whyNumber}>0{i + 1}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <span className="eyebrow">Traveller stories</span>
          <h2 className="section-heading">What people say after the trip</h2>
          <div className={styles.grid3}>
            {testimonials.map((t) => (
              <TestimonialCard key={t.author} quote={t.quote} author={t.author} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <span className="eyebrow">@{siteConfig.instagramHandle}</span>
          <h2 className="section-heading">Follow along on Instagram</h2>
          <InstagramStrip />
        </div>
      </section>

      <section className="section section--cream" id="enquiry">
        <div className="container">
          <div className={styles.enquirySection}>
            <div className={styles.enquiryCopy}>
              <span className="eyebrow">Get a quote</span>
              <h2 className="section-heading">Tell us roughly what you want</h2>
              <p className="section-subcopy">
                Four fields, no account needed. We&apos;ll open a WhatsApp
                chat pre-filled with your details so you can start talking to
                us immediately.
              </p>
            </div>
            <div className={styles.enquiryFormWrap}>
              <HomeEnquirySection />
            </div>
          </div>
        </div>
      </section>
    </QuickQuoteProvider>
  );
}
