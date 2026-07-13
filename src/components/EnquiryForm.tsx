"use client";

import { useState } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { getAllPackages } from "@/lib/packages";
import styles from "./EnquiryForm.module.css";

interface EnquiryFormProps {
  initialInterest?: string;
  initialTravelInfo?: string;
  source: string;
}

export function EnquiryForm({
  initialInterest = "",
  initialTravelInfo = "",
  source,
}: EnquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  );
  const packageNames = getAllPackages().map((pkg) => pkg.name);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || "").trim();
    const interest = String(formData.get("interest") || "").trim();
    const travelInfo = String(formData.get("travelInfo") || "").trim();

    const message = [
      `Hi! I'm ${name}.`,
      `I'm interested in: ${interest}.`,
      `Travel plan: ${travelInfo}.`,
      `My WhatsApp number: ${whatsapp}.`,
    ].join(" ");

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setStatus("submitting");

    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, whatsapp, interest, travelInfo, source }),
      });
    } catch {
      // WhatsApp already opened — lead capture is best-effort.
    } finally {
      setStatus("success");
    }
  }

  if (status === "success") {
    return (
      <div className={styles.success}>
        <p>
          We&apos;ve opened WhatsApp in a new tab with your details filled in
          — just hit send there and we&apos;ll reply shortly.
        </p>
        <button
          type="button"
          className={styles.resetLink}
          onClick={() => setStatus("idle")}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor={`name-${source}`}>Name</label>
        <input
          id={`name-${source}`}
          name="name"
          type="text"
          required
          placeholder="Your name"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor={`whatsapp-${source}`}>WhatsApp number</label>
        <input
          id={`whatsapp-${source}`}
          name="whatsapp"
          type="tel"
          required
          placeholder="e.g. 98765 43210"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor={`interest-${source}`}>Interested in</label>
        <input
          id={`interest-${source}`}
          name="interest"
          type="text"
          required
          list="package-options"
          defaultValue={initialInterest}
          placeholder="e.g. Munnar honeymoon package"
        />
        <datalist id="package-options">
          {packageNames.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
      </div>

      <div className={styles.field}>
        <label htmlFor={`travel-info-${source}`}>
          Travel month &amp; group size
        </label>
        <input
          id={`travel-info-${source}`}
          name="travelInfo"
          type="text"
          required
          defaultValue={initialTravelInfo}
          placeholder="e.g. August 2026 · 2 travellers"
        />
      </div>

      <div className={styles.actions}>
        <button
          type="submit"
          className="btn btn--clay btn--block"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Opening WhatsApp…" : "Get quote on WhatsApp"}
        </button>
      </div>
    </form>
  );
}
