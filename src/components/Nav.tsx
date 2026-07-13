"use client";

import { useState } from "react";
import Link from "next/link";
import { buildWhatsAppLink, genericWhatsAppMessage } from "@/lib/whatsapp";
import styles from "./Nav.module.css";

const links = [
  { href: "/packages?destination=kerala", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const whatsappHref = buildWhatsAppLink(genericWhatsAppMessage);

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          Carmelia <span>Travels</span>
        </Link>

        <nav className={styles.links} aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn--whatsapp btn--sm ${styles.desktopCta}`}
        >
          WhatsApp Us
        </a>

        <button
          className={styles.menuToggle}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className={styles.mobilePanel}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn--whatsapp btn--block ${styles.mobileCta}`}
          >
            WhatsApp Us
          </a>
        </div>
      )}
    </header>
  );
}
