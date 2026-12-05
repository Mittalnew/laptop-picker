import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="z-20 shrink-0 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="flex h-12 w-full items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-slate-900"
        >
          Laptop Picker
        </Link>
        <p className="text-xs text-slate-500">Budget → match → compare</p>
      </div>
    </header>
  );
}
