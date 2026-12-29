import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ListChecks, Salad, Sparkles } from "lucide-react";

import heroImage from "@/assets/hero-thali.jpg.asset.json";
import { NutritionGrid } from "@/components/NutritionGrid";
import { Button } from "@/components/ui/button";
import { RECIPES } from "@/lib/foods";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FitIndia — Diet plans from what is in your kitchen" },
      {
        name: "description",
        content:
          "Tick the foods you have at home and get Indian meals you can cook today, with calories, protein, sugar and more for each dish.",
      },
      { property: "og:title", content: "FitIndia — Diet plans from what is in your kitchen" },
      {
        property: "og:description",
        content:
          "Tick the foods you have at home and get Indian meals you can cook today, with calories, protein, sugar and more for each dish.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  {
    icon: ListChecks,
    title: "Tick what you have",
    text: "Rice, dal, paneer, vegetables — tap the foods sitting in your kitchen right now.",
  },
  {
    icon: Sparkles,
    title: "See what you can cook",
    text: "FitIndia works out which dishes are possible and which need just one more item.",
  },
  {
    icon: Salad,
    title: "Follow a day plan",
    text: "Get breakfast, lunch, dinner and a snack matched to your goal, with full nutrition.",
  },
];

function Index() {
  const sample = RECIPES.find((r) => r.id === "moong-dal-rice");

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Indian home cooking, made simple
          </p>
          <h1 className="mt-6 text-4xl leading-[1.08] font-semibold text-balance sm:text-5xl lg:text-6xl">
            A diet plan made from what is already in your kitchen
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Tick the foods you have at home. FitIndia tells you which healthy dishes you can cook
            today and shows the protein, sugar, calories and more in every plate.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7">
              <Link to="/planner">
                Plan my meals <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-7">
              <Link to="/plans">See plans</Link>
            </Button>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Everyday dishes</dt>
              <dd className="font-display text-2xl font-semibold">{RECIPES.length}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Nutrients per dish</dt>
              <dd className="font-display text-2xl font-semibold">6</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Sign-up needed</dt>
              <dd className="font-display text-2xl font-semibold">None</dd>
            </div>
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-leaf/50" />
          <img
            src={heroImage.url}
            alt="A simple Indian home meal of dal, rotis, salad and curd on a plate"
            width={960}
            height={1200}
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft"
          />
        </div>
      </section>

      <section className="border-y border-border bg-muted/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-semibold">How it works</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                    <s.icon className="size-5" />
                  </span>
                  <span className="font-display text-2xl text-leaf">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold text-balance">
            Know exactly what is on your plate
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every suggested dish comes with calories, protein, carbs, sugar, fat and fibre per
            serving, plus a total for your whole day — so you can pick meals that match your goal.
          </p>
          <ul className="mt-6 space-y-3 text-foreground">
            {[
              "Weight loss, balanced eating or muscle gain",
              "Dishes that need only one or two more items",
              "Your kitchen list is remembered on this device",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        {sample && (
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <p className="text-sm font-medium text-primary">Example dish</p>
            <h3 className="mt-1 text-2xl font-semibold">{sample.name}</h3>
            <p className="mt-2 text-muted-foreground">{sample.method}</p>
            <NutritionGrid nutrition={sample.nutrition} className="mt-6 sm:grid-cols-3" />
            <p className="mt-4 text-xs text-muted-foreground">Approximate values per serving.</p>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-3xl bg-secondary px-6 py-12 text-center sm:px-12">
          <h2 className="text-3xl font-semibold text-secondary-foreground">
            What can you cook today?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-secondary-foreground/80">
            It takes under a minute. No account needed.
          </p>
          <Button asChild size="lg" className="mt-7 rounded-full px-8">
            <Link to="/planner">
              Open the diet planner <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
