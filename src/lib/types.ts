export type DestinationCategory = "kerala" | "south-india" | "international";

export type TripType =
  | "honeymoon"
  | "family"
  | "group"
  | "pilgrimage"
  | "adventure";

export type DurationBucket = "2-3" | "4-5" | "6-plus";

export type BudgetBucket = "under-15k" | "15-30k" | "30k-plus";

export type PriceUnit = "per person" | "per couple";

export type Gradient =
  | "hills"
  | "backwaters"
  | "temple"
  | "beach"
  | "heritage"
  | "wildlife"
  | "international";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  heroGradient: Gradient;
  relatedPackages: string[];
  seoTitle: string;
  seoDescription: string;
  readingTimeMinutes: number;
  content: string;
}

export interface TravelPackage {
  slug: string;
  name: string;
  location: string;
  tag: string;
  destinationCategory: DestinationCategory;
  tripTypes: TripType[];
  durationDays: number;
  durationNights: number;
  durationBucket: DurationBucket;
  price: number;
  priceIsFrom: boolean;
  priceUnit: PriceUnit;
  budgetBucket: BudgetBucket;
  stayType: string;
  transport: string;
  meals: string;
  groupSize: string;
  shortDescription: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  gallery: { gradient: Gradient; caption: string }[];
  gradient: Gradient;
  relatedPosts: string[];
}
