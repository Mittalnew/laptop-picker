import laptopsJson from "@/data/laptops.json";
import { parseLaptopCsv } from "./parseCsv";
import type { Laptop } from "./types";

/**
 * Default loader — reads the sample JSON.
 * To swap datasets later:
 *  1. Replace data/laptops.json, or
 *  2. Call loadLaptopsFromCsv(csvText) with a CSV string.
 */
export function loadLaptops(): Laptop[] {
  return laptopsJson as Laptop[];
}

export function loadLaptopsFromCsv(csvText: string): Laptop[] {
  return parseLaptopCsv(csvText);
}

/** Useful for filter defaults / price slider bounds. */
export function getPriceBounds(laptops: Laptop[]): { min: number; max: number } {
  if (laptops.length === 0) {
    return { min: 0, max: 0 };
  }

  let min = laptops[0].price;
  let max = laptops[0].price;

  for (const laptop of laptops) {
    if (laptop.price < min) min = laptop.price;
    if (laptop.price > max) max = laptop.price;
  }

  return { min, max };
}

export function getAllBrands(laptops: Laptop[]): string[] {
  return [...new Set(laptops.map((laptop) => laptop.brand))].sort();
}

export function getAllScreenSizes(laptops: Laptop[]): number[] {
  return [...new Set(laptops.map((laptop) => laptop.screenSize))].sort(
    (a, b) => a - b,
  );
}
