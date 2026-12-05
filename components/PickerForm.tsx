"use client";

import { FormEvent, useState } from "react";
import { formatInr } from "@/lib/format";
import type {
  PickerAnswers,
  PortabilityPriority,
  ScreenPreference,
  UseCase,
} from "@/lib/types";

const USE_CASE_OPTIONS: { value: UseCase; label: string }[] = [
  { value: "coding", label: "Coding" },
  { value: "gaming", label: "Gaming" },
  { value: "student", label: "Student" },
  { value: "design", label: "Design" },
  { value: "travel", label: "Travel" },
];

const PORTABILITY_OPTIONS: { value: PortabilityPriority; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "balanced", label: "Balanced" },
  { value: "powerful", label: "Powerful" },
];

const SCREEN_OPTIONS: { value: ScreenPreference; label: string }[] = [
  { value: "any", label: "Any" },
  { value: "compact", label: "≤14\"" },
  { value: "standard", label: "15\"" },
  { value: "large", label: "≥15.6\"" },
];

type PickerFormProps = {
  initialAnswers: PickerAnswers;
  onSubmit: (answers: PickerAnswers) => void;
};

export default function PickerForm({ initialAnswers, onSubmit }: PickerFormProps) {
  const [answers, setAnswers] = useState<PickerAnswers>(initialAnswers);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit(answers);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
          Preferences
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
          What do you need?
        </h1>
      </div>

      <div className="space-y-4">
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-slate-800">Budget (INR)</legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs text-slate-500">
              Min · {formatInr(answers.budgetMin)}
              <input
                type="range"
                min={20000}
                max={answers.budgetMax}
                step={5000}
                value={answers.budgetMin}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, budgetMin: Number(e.target.value) }))
                }
                className="mt-1 w-full accent-teal-700"
              />
            </label>
            <label className="text-xs text-slate-500">
              Max · {formatInr(answers.budgetMax)}
              <input
                type="range"
                min={answers.budgetMin}
                max={250000}
                step={5000}
                value={answers.budgetMax}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, budgetMax: Number(e.target.value) }))
                }
                className="mt-1 w-full accent-teal-700"
              />
            </label>
          </div>
        </fieldset>

        <ChoiceRow
          legend="Use case"
          name="useCase"
          options={USE_CASE_OPTIONS}
          value={answers.useCase}
          onChange={(useCase) => setAnswers((prev) => ({ ...prev, useCase }))}
        />

        <ChoiceRow
          legend="Portability"
          name="portability"
          options={PORTABILITY_OPTIONS}
          value={answers.portability}
          onChange={(portability) => setAnswers((prev) => ({ ...prev, portability }))}
        />

        <ChoiceRow
          legend="Screen"
          name="screenPref"
          options={SCREEN_OPTIONS}
          value={answers.screenPref}
          onChange={(screenPref) => setAnswers((prev) => ({ ...prev, screenPref }))}
        />
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        Find matches
      </button>
    </form>
  );
}

function ChoiceRow<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-slate-800">{legend}</legend>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={legend}>
        {options.map((option) => (
          <label
            key={option.value}
            className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-sm transition ${
              value === option.value
                ? "border-teal-600 bg-teal-50 font-medium text-teal-900"
                : "border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
