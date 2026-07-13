"use client";

import { QuickQuoteBar } from "./QuickQuoteBar";
import { useQuickQuote } from "./QuickQuoteContext";

export function HeroQuickQuote() {
  const { submit } = useQuickQuote();

  return (
    <QuickQuoteBar
      onSubmit={({ destination, dates, travellers }) => {
        submit({
          interest: destination ? `${destination} trip` : "Kerala trip",
          travelInfo: [dates, travellers].filter(Boolean).join(" · "),
        });
      }}
    />
  );
}
