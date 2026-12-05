/** Shared types for the laptop picker. Swap the dataset freely — keep this shape. */

export type UseCase = "coding" | "gaming" | "student" | "design" | "travel";

export type PortabilityPriority = "light" | "balanced" | "powerful";

export type ScreenPreference = "any" | "compact" | "standard" | "large";

export type SortOption = "match" | "price-asc" | "price-desc" | "rating";

export interface Laptop {
  id: string;
  name: string;
  brand: string;
  price: number; // INR
  cpu: string;
  ram: number; // GB
  storage: number; // GB
  gpu: string;
  screenSize: number; // inches
  weight: number; // kg
  batteryHours: number;
  rating: number; // 0–5
  useCases: UseCase[];
  image?: string;
}

/** Answers from the "What do you need?" step. */
export interface PickerAnswers {
  budgetMin: number;
  budgetMax: number;
  useCase: UseCase;
  portability: PortabilityPriority;
  screenPref: ScreenPreference;
}

/** Sidebar / drawer filters on the results page. */
export interface FilterState {
  priceMin: number;
  priceMax: number;
  brands: string[];
  minRam: number;
  screenSizes: number[];
  useCase: UseCase | null;
}

export interface ScoredLaptop {
  laptop: Laptop;
  score: number;
  reasons: string[];
}
