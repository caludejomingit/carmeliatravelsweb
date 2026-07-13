"use client";

import { createContext, useContext, useState } from "react";

interface QuickQuoteValues {
  interest: string;
  travelInfo: string;
}

const emptyValues: QuickQuoteValues = { interest: "", travelInfo: "" };

const QuickQuoteContext = createContext<{
  values: QuickQuoteValues;
  submit: (values: QuickQuoteValues) => void;
}>({
  values: emptyValues,
  submit: () => {},
});

export function QuickQuoteProvider({ children }: { children: React.ReactNode }) {
  const [values, setValues] = useState<QuickQuoteValues>(emptyValues);

  function submit(next: QuickQuoteValues) {
    setValues(next);
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <QuickQuoteContext.Provider value={{ values, submit }}>
      {children}
    </QuickQuoteContext.Provider>
  );
}

export function useQuickQuote() {
  return useContext(QuickQuoteContext);
}
