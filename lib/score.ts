import type {
  Laptop,
  PickerAnswers,
  PortabilityPriority,
  ScoredLaptop,
  ScreenPreference,
} from "./types";

/**
 * Rank laptops against the picker answers.
 * Scores are roughly 0–100; higher is a better match.
 */
export function scoreLaptop(
  laptop: Laptop,
  answers: PickerAnswers,
): ScoredLaptop {
  let score = 0;
  const reasons: string[] = [];

  score += scoreBudget(laptop, answers, reasons);
  score += scoreUseCase(laptop, answers, reasons);
  score += scorePortability(laptop, answers.portability, reasons);
  score += scoreScreen(laptop, answers.screenPref, reasons);
  score += laptop.rating * 2; // small quality nudge

  return {
    laptop,
    score: Math.round(Math.min(score, 100)),
    reasons: reasons.slice(0, 3),
  };
}

export function scoreAllLaptops(
  laptops: Laptop[],
  answers: PickerAnswers,
): ScoredLaptop[] {
  return laptops
    .map((laptop) => scoreLaptop(laptop, answers))
    .sort((a, b) => b.score - a.score);
}

function scoreBudget(
  laptop: Laptop,
  answers: PickerAnswers,
  reasons: string[],
): number {
  const { budgetMin, budgetMax } = answers;

  if (laptop.price >= budgetMin && laptop.price <= budgetMax) {
    reasons.push("Fits your budget");
    return 30;
  }

  // Soft penalty if just outside the range (within 15%)
  const below = budgetMin - laptop.price;
  const above = laptop.price - budgetMax;
  const span = Math.max(budgetMax - budgetMin, 1);

  if (below > 0 && below / span <= 0.15) {
    reasons.push("Slightly under budget — good value");
    return 18;
  }

  if (above > 0 && above / span <= 0.15) {
    reasons.push("Slightly over budget");
    return 12;
  }

  return 0;
}

function scoreUseCase(
  laptop: Laptop,
  answers: PickerAnswers,
  reasons: string[],
): number {
  if (!laptop.useCases.includes(answers.useCase)) {
    return 0;
  }

  const labels: Record<string, string> = {
    coding: "Solid pick for coding",
    gaming: "Built for gaming",
    student: "Good everyday student laptop",
    design: "Handles design workloads",
    travel: "Travel-friendly choice",
  };

  reasons.push(labels[answers.useCase] ?? "Matches your use case");
  return 25;
}

function scorePortability(
  laptop: Laptop,
  priority: PortabilityPriority,
  reasons: string[],
): number {
  if (priority === "light") {
    let points = 0;
    if (laptop.weight <= 1.5) {
      points += 12;
      reasons.push("Light enough to carry daily");
    } else if (laptop.weight <= 1.8) {
      points += 7;
    }

    if (laptop.batteryHours >= 10) {
      points += 10;
      reasons.push("Great battery for travel");
    } else if (laptop.batteryHours >= 8) {
      points += 6;
    }

    return points;
  }

  if (priority === "powerful") {
    let points = 0;
    if (laptop.ram >= 24) {
      points += 10;
      reasons.push("Plenty of RAM for heavy work");
    } else if (laptop.ram >= 16) {
      points += 6;
    }

    const gpu = laptop.gpu.toLowerCase();
    if (gpu.includes("rtx") || gpu.includes("m3") || gpu.includes("m4")) {
      points += 12;
      reasons.push("Strong GPU for demanding tasks");
    } else if (gpu.includes("arc") || gpu.includes("radeon")) {
      points += 6;
    }

    return points;
  }

  // balanced: reward a middle ground
  let points = 0;
  if (laptop.weight <= 2 && laptop.ram >= 16) {
    points += 10;
    reasons.push("Balanced power and portability");
  }
  if (laptop.batteryHours >= 7) {
    points += 5;
  }
  return points;
}

function scoreScreen(
  laptop: Laptop,
  pref: ScreenPreference,
  reasons: string[],
): number {
  if (pref === "any") return 5;

  const size = laptop.screenSize;

  if (pref === "compact" && size <= 14.2) {
    reasons.push("Compact screen size");
    return 10;
  }

  if (pref === "standard" && size > 14.2 && size < 16) {
    reasons.push("Standard screen size");
    return 10;
  }

  if (pref === "large" && size >= 15.6) {
    reasons.push("Large screen for comfort");
    return 10;
  }

  return 0;
}
