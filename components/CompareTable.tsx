import { formatInr, formatStorage, formatWeight } from "@/lib/format";
import type { Laptop } from "@/lib/types";

type CompareTableProps = {
  laptops: Laptop[];
};

type Row = {
  label: string;
  values: (string | number)[];
  lowerIsBetter?: boolean;
  numeric?: number[];
};

export default function CompareTable({ laptops }: CompareTableProps) {
  if (laptops.length < 2) return null;

  const rows: Row[] = [
    {
      label: "Price",
      values: laptops.map((l) => formatInr(l.price)),
      numeric: laptops.map((l) => l.price),
      lowerIsBetter: true,
    },
    { label: "CPU", values: laptops.map((l) => l.cpu) },
    {
      label: "RAM",
      values: laptops.map((l) => `${l.ram} GB`),
      numeric: laptops.map((l) => l.ram),
    },
    {
      label: "Storage",
      values: laptops.map((l) => formatStorage(l.storage)),
      numeric: laptops.map((l) => l.storage),
    },
    { label: "GPU", values: laptops.map((l) => l.gpu) },
    {
      label: "Screen",
      values: laptops.map((l) => `${l.screenSize}"`),
      numeric: laptops.map((l) => l.screenSize),
    },
    {
      label: "Weight",
      values: laptops.map((l) => formatWeight(l.weight)),
      numeric: laptops.map((l) => l.weight),
      lowerIsBetter: true,
    },
    {
      label: "Battery",
      values: laptops.map((l) => `~${l.batteryHours}h`),
      numeric: laptops.map((l) => l.batteryHours),
    },
    {
      label: "Rating",
      values: laptops.map((l) => `${l.rating}/5`),
      numeric: laptops.map((l) => l.rating),
    },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th scope="col" className="px-3 py-2 font-medium text-slate-500">
              Spec
            </th>
            {laptops.map((laptop) => (
              <th
                key={laptop.id}
                scope="col"
                className="px-3 py-2 font-semibold text-slate-900"
              >
                {laptop.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const bestIndexes = findBestIndexes(row);
            return (
              <tr key={row.label} className="border-b border-slate-100 last:border-0">
                <th
                  scope="row"
                  className="whitespace-nowrap px-3 py-2 font-medium text-slate-500"
                >
                  {row.label}
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={`${row.label}-${index}`}
                    className={`px-3 py-2 text-slate-800 ${
                      bestIndexes.has(index)
                        ? "bg-teal-50 font-semibold text-teal-900"
                        : ""
                    }`}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function findBestIndexes(row: Row): Set<number> {
  if (!row.numeric || row.numeric.length === 0) return new Set();

  const values = row.numeric;
  const target = row.lowerIsBetter
    ? Math.min(...values)
    : Math.max(...values);

  const indexes = new Set<number>();
  values.forEach((value, index) => {
    if (value === target) indexes.add(index);
  });
  return indexes;
}
