import type { Nutrition } from "@/lib/foods";
import { cn } from "@/lib/utils";

const round = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));

export function NutritionGrid({
  nutrition,
  className,
  emphasis = false,
}: {
  nutrition: Nutrition;
  className?: string;
  emphasis?: boolean;
}) {
  const cells = [
    { label: "Calories", value: round(nutrition.calories), unit: "kcal" },
    { label: "Protein", value: round(nutrition.protein), unit: "g" },
    { label: "Carbs", value: round(nutrition.carbs), unit: "g" },
    { label: "Sugar", value: round(nutrition.sugar), unit: "g" },
    { label: "Fat", value: round(nutrition.fat), unit: "g" },
    { label: "Fibre", value: round(nutrition.fiber), unit: "g" },
  ];
  return (
    <dl className={cn("grid grid-cols-3 gap-2 sm:grid-cols-6", className)}>
      {cells.map((c) => (
        <div
          key={c.label}
          className={cn(
            "rounded-lg px-2.5 py-2 text-center",
            emphasis ? "bg-card" : "bg-muted",
          )}
        >
          <dt className="text-[0.7rem] font-medium uppercase tracking-wide text-muted-foreground">
            {c.label}
          </dt>
          <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">
            {c.value}
            <span className="ml-0.5 text-xs font-normal text-muted-foreground">{c.unit}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
