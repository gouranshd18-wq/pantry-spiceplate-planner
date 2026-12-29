import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Info } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Plans & pricing — FitIndia" },
      {
        name: "description",
        content:
          "Choose a FitIndia subscription: a free starter plan, Plus for weekly diet plans, or Family for the whole household.",
      },
      { property: "og:title", content: "Plans & pricing — FitIndia" },
      {
        property: "og:description",
        content:
          "Choose a FitIndia subscription: a free starter plan, Plus for weekly diet plans, or Family for the whole household.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PlansPage,
});

interface Plan {
  id: string;
  name: string;
  price: number;
  tagline: string;
  features: string[];
  featured?: boolean;
}

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 0,
    tagline: "Everything you need to plan today's meals.",
    features: ["Kitchen-based dish suggestions", "Daily diet plan", "Nutrition for every dish"],
  },
  {
    id: "plus",
    name: "Plus",
    price: 199,
    tagline: "For anyone following a goal week after week.",
    features: [
      "Everything in Starter",
      "7-day diet plans",
      "Weekly shopping list",
      "Daily protein and sugar targets",
    ],
    featured: true,
  },
  {
    id: "family",
    name: "Family",
    price: 399,
    tagline: "One kitchen, different goals for each person.",
    features: [
      "Everything in Plus",
      "Up to 5 family members",
      "Separate goals per person",
      "Portion guide for each plate",
    ],
  },
];

function PlansPage() {
  const [chosen, setChosen] = useState<Plan | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-semibold sm:text-4xl">Simple plans for healthier eating</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Start free. Upgrade when you want weekly plans and more guidance.
        </p>
      </div>

      <p
        role="note"
        className="mx-auto mt-8 flex max-w-2xl items-start gap-2.5 rounded-xl border border-border bg-muted px-4 py-3 text-sm text-muted-foreground"
      >
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />
        Demo: online payment is not connected yet, so subscriptions cannot be bought on this page
        for now.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {PLANS.map((plan) => (
          <article
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-3xl border bg-card p-7 shadow-soft",
              plan.featured ? "border-primary" : "border-border",
            )}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                Most popular
              </span>
            )}
            <h2 className="text-2xl font-semibold">{plan.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
            <p className="mt-6 flex items-baseline gap-1">
              <span className="font-display text-4xl font-semibold tabular-nums">
                {plan.price === 0 ? "Free" : `₹${plan.price}`}
              </span>
              {plan.price > 0 && <span className="text-muted-foreground">/ month</span>}
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-sm">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            {plan.price === 0 ? (
              <Button asChild variant="outline" size="lg" className="mt-8 rounded-full">
                <Link to="/planner">Use the free planner</Link>
              </Button>
            ) : (
              <Button
                size="lg"
                variant={plan.featured ? "default" : "outline"}
                className="mt-8 rounded-full"
                onClick={() => setChosen(plan)}
              >
                Subscribe to {plan.name}
              </Button>
            )}
          </article>
        ))}
      </div>

      <Dialog open={chosen !== null} onOpenChange={(open) => !open && setChosen(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              {chosen?.name} plan — ₹{chosen?.price} / month
            </DialogTitle>
            <DialogDescription>
              Payment is not connected yet, so nothing has been charged and no subscription has
              been started. This checkout is a demo until online payments are set up.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button className="rounded-full" onClick={() => setChosen(null)}>
              Okay, got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
