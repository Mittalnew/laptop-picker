import type { FilterState, Laptop, ScoredLaptop, SortOption } from "./types";

export function filterScoredLaptops(
  scored: ScoredLaptop[],
  filters: FilterState,
): ScoredLaptop[] {
  return scored.filter(({ laptop }) => matchesFilters(laptop, filters));
}

export function matchesFilters(laptop: Laptop, filters: FilterState): boolean {
  if (laptop.price < filters.priceMin || laptop.price > filters.priceMax) {
    return false;
  }

  if (filters.brands.length > 0 && !filters.brands.includes(laptop.brand)) {
    return false;
  }

  if (laptop.ram < filters.minRam) {
    return false;
  }

  if (
    filters.screenSizes.length > 0 &&
    !filters.screenSizes.includes(laptop.screenSize)
  ) {
    return false;
  }

  if (filters.useCase && !laptop.useCases.includes(filters.useCase)) {
    return false;
  }

  return true;
}

export function sortScoredLaptops(
  scored: ScoredLaptop[],
  sort: SortOption,
): ScoredLaptop[] {
  const copy = [...scored];

  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.laptop.price - b.laptop.price);
    case "price-desc":
      return copy.sort((a, b) => b.laptop.price - a.laptop.price);
    case "rating":
      return copy.sort((a, b) => b.laptop.rating - a.laptop.rating);
    case "match":
    default:
      return copy.sort((a, b) => b.score - a.score);
  }
}
