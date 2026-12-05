# Laptop Picker

A single-page Next.js (App Router) + TypeScript + Tailwind starter that ranks laptops from a local dataset. No backend — deploy to Vercel as-is.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

Everything lives on `/`:

1. **Preferences** — budget, use case, portability, screen  
2. Submit sets `view=results` in the URL and swaps to the matches UI on the same page  
3. Compact filter bar + card grid; compare opens in a modal  
4. **Edit prefs** hides results and brings the form back (answers stay in the URL)

Shareable links use search params for answers, filters, sort, and compare.

## Folder structure

```
app/           # Single page (`/`)
components/    # UI only
data/          # Sample dataset (laptops.json)
lib/           # Types, loading, scoring, filters, URL helpers
```

| Path | Role |
|------|------|
| `data/laptops.json` | Sample catalog (15 laptops, INR) |
| `lib/types.ts` | Shared `Laptop` / picker types |
| `lib/loadLaptops.ts` | Loads JSON; also exposes CSV loading |
| `lib/parseCsv.ts` | CSV → `Laptop[]` |
| `lib/score.ts` | Pure scoring + reasons |
| `lib/filterLaptops.ts` | Pure filter + sort |
| `lib/urlParams.ts` | Shareable search params (`view=results`, etc.) |
| `components/PickerApp.tsx` | Single-page step switch + results |

## Swap in a new dataset

**JSON:** replace `data/laptops.json` (keep `Laptop` field names).

**CSV:** header like:

```text
id,name,brand,price,cpu,ram,storage,gpu,screenSize,weight,batteryHours,rating,useCases,image
```

`useCases` is pipe-separated (`coding|travel`). Convert to JSON, or call `loadLaptopsFromCsv(csvText)`.

## Scripts

- `npm run dev` — local development  
- `npm run build` — production build  
- `npm start` — serve production build  
- `npm run lint` — ESLint
