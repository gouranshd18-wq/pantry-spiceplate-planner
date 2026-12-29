import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { NutritionGrid } from "@/components/NutritionGrid";
import { Button } from "@/components/ui/button";
import { INGREDIENT_GROUPS, ingredientName, type Meal, type Recipe } from "@/lib/foods";
import { loadPantry, savePantry } from "@/lib/pantry-storage";
import {
  MEAL_ORDER,
  almostRecipes,
  readyRecipes,
  suggestDayPlan,
  totalNutrition,
  type Goal,
} from "@/lib/planner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "Diet planner — FitIndia" },
      {
        name: "description",
        content:
          "Select the foods in your kitchen and see which Indian dishes you can cook, with a day plan and nutrition for each meal.",
      },
      { property: "og:title", content: "Diet planner — FitIndia" },
      {
        property: "og:description",
        content:
          "Select the foods in your kitchen and see which Indian dishes you can cook, with a day plan and nutrition for each meal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PlannerPage,
});

const GOALS: { id: Goal; label: string; hint: string }[] = [
  { id: "lose", label: "Weight loss", hint: "Lowest calories first" },
  { id: "balanced", label: "Balanced", hint: "Protein and fibre mix" },
  { id: "muscle", label: "Muscle gain", hint: "Highest protein first" },
];

const MEAL_LABEL: Record<Meal, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
};

const COMMON = ["rice", "atta", "moong-dal", "onion", "tomato", "potato", "curd", "milk", "lemon"];

function PlannerPage() {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [goal, setGoal] = useState<Goal>("balanced");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = loadPantry();
    if (saved) {
      setSelected(new Set(saved.selected));
      setGoal(saved.goal);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) savePantry({ selected: [...selected], goal });
  }, [selected, goal, loaded]);

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const ready = useMemo(() => readyRecipes(selected), [selected]);
  const almost = useMemo(() => almostRecipes(selected), [selected]);
  const plan = useMemo(() => suggestDayPlan(selected, goal), [selected, goal]);
  const planned = MEAL_ORDER.map((m) => plan[m]).filter((r): r is Recipe => r !== null);
  const dayTotal = totalNutrition(planned);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold sm:text-4xl">Diet planner</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Tap everything you have at home. Your dishes and day plan update as you go.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">My kitchen</h2>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-sm font-medium text-secondary-foreground">
                <span data-testid="selected-count">{selected.size}</span> selected
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => setSelected((prev) => new Set([...prev, ...COMMON]))}
              >
                <Plus /> Add common staples
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full"
                disabled={selected.size === 0}
                onClick={() => setSelected(new Set())}
              >
                Clear all
              </Button>
            </div>

            <div className="mt-5 space-y-5">
              {INGREDIENT_GROUPS.map((group) => (
                <fieldset key={group.title}>
                  <legend className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.title}
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const on = selected.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(item.id)}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                            on
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-secondary",
                          )}
                        >
                          {on && <Check className="size-3.5" />}
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
            <p className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">
              We assume you already have salt, water, cooking oil and basic spices.
            </p>
          </div>
        </aside>

        <div className="min-w-0 space-y-10">
          <section aria-labelledby="goal-heading">
            <h2 id="goal-heading" className="text-xl font-semibold">
              My goal
            </h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={goal === g.id}
                  onClick={() => setGoal(g.id)}
                  className={cn(
                    "cursor-pointer rounded-xl border px-4 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                    goal === g.id
                      ? "border-primary bg-secondary"
                      : "border-border bg-card hover:border-primary/40",
                  )}
                >
                  <span className="block font-semibold">{g.label}</span>
                  <span className="block text-sm text-muted-foreground">{g.hint}</span>
                </button>
              ))}
            </div>
          </section>

          <section aria-labelledby="day-heading" className="rounded-2xl bg-secondary p-5 sm:p-6">
            <h2 id="day-heading" className="text-xl font-semibold text-secondary-foreground">
              Your day plan
            </h2>
            {planned.length === 0 ? (
              <p className="mt-2 text-secondary-foreground/80">
                Select a few foods on the left and your meals for the day will appear here.
              </p>
            ) : (
              <>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {MEAL_ORDER.map((meal) => {
                    const r = plan[meal];
                    return (
                      <li key={meal} className="rounded-xl bg-card px-4 py-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                          {MEAL_LABEL[meal]}
                        </p>
                        {r ? (
                          <>
                            <p className="mt-0.5 font-semibold">{r.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {r.nutrition.calories} kcal · {r.nutrition.protein} g protein
                            </p>
                          </>
                        ) : (
                          <p className="mt-0.5 text-sm text-muted-foreground">
                            Nothing to cook yet — add more foods.
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-5 text-sm font-semibold text-secondary-foreground">
                  Total for the day
                </p>
                <NutritionGrid nutrition={dayTotal} emphasis className="mt-2" />
              </>
            )}
          </section>

          <section aria-labelledby="ready-heading">
            <h2 id="ready-heading" className="text-xl font-semibold">
              You can cook now{" "}
              <span className="font-sans text-base font-medium text-muted-foreground">
                ({ready.length})
              </span>
            </h2>
            {ready.length === 0 ? (
              <p className="mt-3 rounded-xl border border-dashed border-border px-4 py-8 text-center text-muted-foreground">
                No full dishes yet. Try “Add common staples” to get started.
              </p>
            ) : (
              <ul className="mt-4 grid gap-4 xl:grid-cols-2">
                {ready.map((r) => (
                  <li key={r.id}>
                    <RecipeCard recipe={r} selected={selected} />
                  </li>
                ))}
              </ul>
            )}
          </section>

          {almost.length > 0 && (
            <section aria-labelledby="almost-heading">
              <h2 id="almost-heading" className="text-xl font-semibold">
                Almost there
              </h2>
              <p className="mt-1 text-muted-foreground">
                One or two more items and you could make these.
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {almost.map(({ recipe, missing }) => (
                  <li
                    key={recipe.id}
                    className="rounded-xl border border-border bg-card px-4 py-3"
                  >
                    <p className="font-semibold">{recipe.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {recipe.nutrition.calories} kcal · {recipe.nutrition.protein} g protein ·{" "}
                      {recipe.nutrition.sugar} g sugar
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-sm">
                      <span className="text-muted-foreground">Missing:</span>
                      {missing.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => toggle(id)}
                          aria-label={`Add ${ingredientName(id)} to my kitchen`}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-dashed border-primary/50 px-2.5 py-0.5 font-medium text-primary transition-colors hover:bg-secondary"
                        >
                          <Plus className="size-3" />
                          {ingredientName(id)}
                        </button>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function RecipeCard({ recipe, selected }: { recipe: Recipe; selected: ReadonlySet<string> }) {
  const extras = recipe.goodWith.filter((id) => selected.has(id));
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <h3 className="text-lg font-semibold">{recipe.name}</h3>
        <span className="inline-flex shrink-0 items-center gap-1 text-sm text-muted-foreground">
          <Clock className="size-3.5" /> {recipe.minutes} min
        </span>
      </div>
      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-primary">
        {recipe.meals.map((m) => MEAL_LABEL[m]).join(" · ")}
      </p>
      <p className="mt-3 text-sm text-muted-foreground">{recipe.method}</p>
      <p className="mt-3 text-sm">
        <span className="font-medium">Uses:</span>{" "}
        <span className="text-muted-foreground">
          {[...recipe.needs, ...extras].map(ingredientName).join(", ")}
        </span>
      </p>
      <NutritionGrid nutrition={recipe.nutrition} className="mt-4 sm:grid-cols-3" />
    </article>
  );
}
