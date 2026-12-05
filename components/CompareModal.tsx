"use client";

import { useEffect } from "react";
import CompareTable from "./CompareTable";
import type { Laptop } from "@/lib/types";

type CompareModalProps = {
  open: boolean;
  laptops: Laptop[];
  onClose: () => void;
};

export default function CompareModal({ open, laptops, onClose }: CompareModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || laptops.length < 2) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="compare-heading">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/45"
        aria-label="Close compare"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-t-2xl bg-white shadow-xl sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div>
            <h2 id="compare-heading" className="text-base font-semibold text-slate-900">
              Compare
            </h2>
            <p className="text-xs text-slate-500">Best value in each row is highlighted</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
          >
            Close
          </button>
        </div>
        <div className="max-h-[70vh] overflow-auto p-2 sm:p-3">
          <CompareTable laptops={laptops} />
        </div>
      </div>
    </div>
  );
}
