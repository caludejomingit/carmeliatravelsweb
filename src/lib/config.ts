// Central site configuration. Change the WhatsApp number in ONE place — everything else reads from here.
export const siteConfig = {
  name: "Carmelia Travels",
  tagline: "Kerala, India & beyond — planned with a local's eye",
  url: "https://www.carmeliatravels.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919745388584",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 97453 88584",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@carmeliatravels.com",
  instagramHandle: "carmeliatravels24",
  instagramUrl: "https://www.instagram.com/carmeliatravels24",
  address: {
    line1: "2nd Floor, Palarivattom Junction",
    line2: "Palarivattom, Kochi, Kerala 682025",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Palarivattom,Kochi,Kerala&output=embed",
  },
  trustStrip: {
    tripsPlanned: "500+ trips planned",
    googleRating: "4.8/5 on Google",
    replyTime: "WhatsApp replies within the hour",
  },
} as const;
