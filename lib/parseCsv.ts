import type { Laptop, UseCase } from "./types";

const VALID_USE_CASES = new Set<UseCase>([
  "coding",
  "gaming",
  "student",
  "design",
  "travel",
]);

/**
 * Tiny CSV parser for laptop rows.
 * Expected header:
 * id,name,brand,price,cpu,ram,storage,gpu,screenSize,weight,batteryHours,rating,useCases,image
 * useCases is a pipe-separated list, e.g. coding|travel
 */
export function parseLaptopCsv(csvText: string): Laptop[] {
  const lines = csvText
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);

  if (lines.length < 2) return [];

  const headers = splitCsvLine(lines[0]).map((h) => h.trim());
  const laptops: Laptop[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = splitCsvLine(lines[i]);
    const row: Record<string, string> = {};

    headers.forEach((header, index) => {
      row[header] = (values[index] ?? "").trim();
    });

    laptops.push(rowToLaptop(row));
  }

  return laptops;
}

function rowToLaptop(row: Record<string, string>): Laptop {
  const useCases = (row.useCases || "")
    .split("|")
    .map((value) => value.trim())
    .filter((value): value is UseCase => VALID_USE_CASES.has(value as UseCase));

  const laptop: Laptop = {
    id: row.id,
    name: row.name,
    brand: row.brand,
    price: Number(row.price),
    cpu: row.cpu,
    ram: Number(row.ram),
    storage: Number(row.storage),
    gpu: row.gpu,
    screenSize: Number(row.screenSize),
    weight: Number(row.weight),
    batteryHours: Number(row.batteryHours),
    rating: Number(row.rating),
    useCases,
  };

  if (row.image) {
    laptop.image = row.image;
  }

  return laptop;
}

/** Handles quoted fields so commas inside names don't break the row. */
function splitCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      const next = line[i + 1];
      if (inQuotes && next === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      fields.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  fields.push(current);
  return fields;
}
