import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { buildWhatsAppLink, genericWhatsAppMessage } from "@/lib/whatsapp";
import { EnquiryForm } from "@/components/EnquiryForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Carmelia Travels — WhatsApp, call, email or visit our office in Palarivattom, Kochi. Tell us about your trip and we'll quote it honestly.",
};

export default function ContactPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1>Get in touch</h1>
          <p>
            The fastest way to reach us is WhatsApp — most enquiries get a
            reply within the hour during business hours.
          </p>
        </div>
      </section>

      <div className="container">
        <div className={styles.layout}>
          <div className={styles.formCard}>
            <h2>Send an enquiry</h2>
            <EnquiryForm source="Contact page" />
          </div>

          <div className={styles.infoCard}>
            <div className={styles.infoBlock}>
              <div className={styles.infoLabel}>WhatsApp</div>
              <div className={styles.infoValue}>
                <a
                  href={buildWhatsAppLink(genericWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            <div className={styles.infoBlock}>
              <div className={styles.infoLabel}>Call</div>
              <div className={styles.infoValue}>
                <a href={`tel:${siteConfig.whatsappNumber}`}>
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            <div className={styles.infoBlock}>
              <div className={styles.infoLabel}>Email</div>
              <div className={styles.infoValue}>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </div>
            </div>

            <div className={styles.infoBlock}>
              <div className={styles.infoLabel}>Office</div>
              <div className={styles.infoValue}>
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.line2}
              </div>
            </div>

            <div className={styles.mapFrame}>
              <iframe
                src={siteConfig.address.mapEmbedUrl}
                loading="lazy"
                title="Carmelia Travels office location"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
