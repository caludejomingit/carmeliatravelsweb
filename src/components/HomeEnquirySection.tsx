"use client";

import { EnquiryForm } from "./EnquiryForm";
import { useQuickQuote } from "./QuickQuoteContext";

export function HomeEnquirySection() {
  const { values } = useQuickQuote();

  return (
    <EnquiryForm
      key={`${values.interest}-${values.travelInfo}`}
      initialInterest={values.interest}
      initialTravelInfo={values.travelInfo}
      source="Home quick quote"
    />
  );
}
