import { siteConfig } from "./config";

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export function packageWhatsAppMessage(
  name: string,
  price: number,
  priceUnit: string
): string {
  return `Hi! I'm interested in the ${name} package (₹${price.toLocaleString(
    "en-IN"
  )}/${priceUnit}).`;
}

export const genericWhatsAppMessage =
  "Hi! I'd like help planning a Kerala trip.";

export function quickQuoteWhatsAppMessage(fields: {
  destination?: string;
  dates?: string;
  travellers?: string;
}): string {
  const parts = [
    "Hi! I'd like a quote for a trip.",
    fields.destination && `Destination: ${fields.destination}.`,
    fields.dates && `Travel dates: ${fields.dates}.`,
    fields.travellers && `Travellers: ${fields.travellers}.`,
  ].filter(Boolean);
  return parts.join(" ");
}
