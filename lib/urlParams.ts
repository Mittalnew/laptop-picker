import type {
  FilterState,
  PickerAnswers,
  PortabilityPriority,
  ScreenPreference,
  SortOption,
  UseCase,
} from "./types";

const USE_CASES: UseCase[] = [
  "coding",
  "gaming",
  "student",
  "design",
  "travel",
];

const PORTABILITY: PortabilityPriority[] = ["light", "balanced", "powerful"];
const SCREENS: ScreenPreference[] = ["any", "compact", "standard", "large"];
const SORTS: SortOption[] = ["match", "price-asc", "price-desc", "rating"];

export const DEFAULT_ANSWERS: PickerAnswers = {
  budgetMin: 40000,
  budgetMax: 100000,
  useCase: "coding",
  portability: "balanced",
  screenPref: "any",
};

/** Read picker answers from URL search params (with safe fallbacks). */
export function answersFromParams(
  params: URLSearchParams,
): PickerAnswers {
  return {
    budgetMin: readNumber(params.get("budgetMin"), DEFAULT_ANSWERS.budgetMin),
    budgetMax: readNumber(params.get("budgetMax"), DEFAULT_ANSWERS.budgetMax),
    useCase: readEnum(params.get("useCase"), USE_CASES, DEFAULT_ANSWERS.useCase),
    portability: readEnum(
      params.get("portability"),
      PORTABILITY,
      DEFAULT_ANSWERS.portability,
    ),
    screenPref: readEnum(
      params.get("screenPref"),
      SCREENS,
      DEFAULT_ANSWERS.screenPref,
    ),
  };
}

export function filtersFromParams(
  params: URLSearchParams,
  priceBounds: { min: number; max: number },
): FilterState {
  return {
    priceMin: readNumber(params.get("priceMin"), priceBounds.min),
    priceMax: readNumber(params.get("priceMax"), priceBounds.max),
    brands: readList(params.get("brands")),
    minRam: readNumber(params.get("minRam"), 0),
    screenSizes: readList(params.get("screens")).map(Number).filter((n) => !Number.isNaN(n)),
    useCase: readOptionalEnum(params.get("filterUseCase"), USE_CASES),
  };
}

export function sortFromParams(params: URLSearchParams): SortOption {
  return readEnum(params.get("sort"), SORTS, "match");
}

export function compareFromParams(params: URLSearchParams): string[] {
  return readList(params.get("compare")).slice(0, 3);
}

/** Single-page app: results show when view=results is in the URL. */
export function isResultsView(params: URLSearchParams): boolean {
  return params.get("view") === "results";
}

/** Build a query string from answers + current filter/sort/compare state. */
export function buildResultsQuery(options: {
  answers: PickerAnswers;
  filters?: FilterState;
  sort?: SortOption;
  compare?: string[];
  priceBounds?: { min: number; max: number };
  /** Default true — set false when returning to the preferences step. */
  showResults?: boolean;
}): string {
  const {
    answers,
    filters,
    sort = "match",
    compare = [],
    priceBounds,
    showResults = true,
  } = options;
  const params = new URLSearchParams();

  if (showResults) {
    params.set("view", "results");
  }

  params.set("budgetMin", String(answers.budgetMin));
  params.set("budgetMax", String(answers.budgetMax));
  params.set("useCase", answers.useCase);
  params.set("portability", answers.portability);
  params.set("screenPref", answers.screenPref);

  if (filters) {
    if (!priceBounds || filters.priceMin !== priceBounds.min) {
      params.set("priceMin", String(filters.priceMin));
    }
    if (!priceBounds || filters.priceMax !== priceBounds.max) {
      params.set("priceMax", String(filters.priceMax));
    }
    if (filters.brands.length > 0) {
      params.set("brands", filters.brands.join(","));
    }
    if (filters.minRam > 0) {
      params.set("minRam", String(filters.minRam));
    }
    if (filters.screenSizes.length > 0) {
      params.set("screens", filters.screenSizes.join(","));
    }
    if (filters.useCase) {
      params.set("filterUseCase", filters.useCase);
    }
  }

  if (sort !== "match") {
    params.set("sort", sort);
  }

  if (compare.length > 0) {
    params.set("compare", compare.join(","));
  }

  return params.toString();
}

function readNumber(value: string | null, fallback: number): number {
  if (value === null || value === "") return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function readList(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function readEnum<T extends string>(
  value: string | null,
  allowed: T[],
  fallback: T,
): T {
  if (value && (allowed as string[]).includes(value)) {
    return value as T;
  }
  return fallback;
}

function readOptionalEnum<T extends string>(
  value: string | null,
  allowed: T[],
): T | null {
  if (value && (allowed as string[]).includes(value)) {
    return value as T;
  }
  return null;
}
