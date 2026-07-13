export const FILTER_GROUPS = [
  {
    key: "destination",
    label: "Destination",
    options: [
      { value: "kerala", label: "Kerala" },
      { value: "south-india", label: "South India" },
      { value: "international", label: "International" },
    ],
  },
  {
    key: "type",
    label: "Trip type",
    options: [
      { value: "honeymoon", label: "Honeymoon" },
      { value: "family", label: "Family" },
      { value: "group", label: "Group" },
      { value: "pilgrimage", label: "Pilgrimage" },
      { value: "adventure", label: "Adventure" },
    ],
  },
  {
    key: "duration",
    label: "Duration",
    options: [
      { value: "2-3", label: "2–3 Days" },
      { value: "4-5", label: "4–5 Days" },
      { value: "6-plus", label: "6+ Days" },
    ],
  },
  {
    key: "budget",
    label: "Budget (per person)",
    options: [
      { value: "under-15k", label: "Under ₹15k" },
      { value: "15-30k", label: "₹15k–30k" },
      { value: "30k-plus", label: "₹30k+" },
    ],
  },
] as const;

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "duration-asc", label: "Duration: Shortest first" },
] as const;
