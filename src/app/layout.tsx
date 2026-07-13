import type { Metadata } from "next";
import { Spectral, Karla, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { WhatsAppMessageProvider } from "@/components/WhatsAppMessageContext";
import { siteConfig } from "@/lib/config";

const spectral = Spectral({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic", "normal"],
});

const karla = Karla({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Kerala, India & International Tour Packages`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Kochi-based tour operator planning Kerala, South India and international holidays — honeymoons, family trips, group tours and pilgrimages, arranged over WhatsApp.",
  openGraph: {
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spectral.variable} ${karla.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <WhatsAppMessageProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Nav />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </WhatsAppMessageProvider>
      </body>
    </html>
  );
}
