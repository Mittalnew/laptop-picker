import { Suspense } from "react";
import PickerApp from "@/components/PickerApp";
import ResultsSkeleton from "@/components/ResultsSkeleton";
import { loadLaptops } from "@/lib/loadLaptops";

export default function HomePage() {
  const laptops = loadLaptops();

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Suspense fallback={<ResultsSkeleton />}>
        <PickerApp laptops={laptops} />
      </Suspense>
    </div>
  );
}
