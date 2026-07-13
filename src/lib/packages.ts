import packagesData from "@/data/packages.json";
import type {
  BudgetBucket,
  DestinationCategory,
  DurationBucket,
  TravelPackage,
  TripType,
} from "./types";

const packages = packagesData as TravelPackage[];

export function getAllPackages(): TravelPackage[] {
  return packages;
}

export function getPackageBySlug(slug: string): TravelPackage | undefined {
  return packages.find((pkg) => pkg.slug === slug);
}

export function getFeaturedPackages(count = 3): TravelPackage[] {
  const bestsellers = packages.filter((pkg) => pkg.tag === "Bestseller");
  const rest = packages.filter((pkg) => pkg.tag !== "Bestseller");
  return [...bestsellers, ...rest].slice(0, count);
}

export function getPackagesBySlugs(slugs: string[]): TravelPackage[] {
  return slugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg): pkg is TravelPackage => Boolean(pkg));
}

export interface PackageFilters {
  destination?: DestinationCategory[];
  tripType?: TripType[];
  duration?: DurationBucket[];
  budget?: BudgetBucket[];
}

export function filterPackages(
  filters: PackageFilters
): TravelPackage[] {
  return packages.filter((pkg) => {
    if (
      filters.destination?.length &&
      !filters.destination.includes(pkg.destinationCategory)
    ) {
      return false;
    }
    if (
      filters.tripType?.length &&
      !filters.tripType.some((t) => pkg.tripTypes.includes(t))
    ) {
      return false;
    }
    if (
      filters.duration?.length &&
      !filters.duration.includes(pkg.durationBucket)
    ) {
      return false;
    }
    if (filters.budget?.length && !filters.budget.includes(pkg.budgetBucket)) {
      return false;
    }
    return true;
  });
}
