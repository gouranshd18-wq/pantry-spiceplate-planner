import { RECIPES, type Meal, type Nutrition, type Recipe } from "./foods";

export type Goal = "balanced" | "lose" | "muscle";

export const MEAL_ORDER: Meal[] = ["breakfast", "lunch", "dinner", "snack"];

export interface RecipeMatch {
  recipe: Recipe;
  /** Ingredient ids the recipe needs that are not selected. */
  missing: string[];
}

/** How many missing items still counts as "almost there". */
export const ALMOST_LIMIT = 2;

export function matchRecipes(
  selected: ReadonlySet<string>,
  recipes: Recipe[] = RECIPES,
): RecipeMatch[] {
  return recipes.map((recipe) => ({
    recipe,
    missing: recipe.needs.filter((id) => !selected.has(id)),
  }));
}

/** Recipes the user can cook right now: every needed item is selected. */
export function readyRecipes(selected: ReadonlySet<string>, recipes: Recipe[] = RECIPES): Recipe[] {
  return matchRecipes(selected, recipes)
    .filter((m) => m.missing.length === 0)
    .map((m) => m.recipe);
}

/** Recipes missing only one or two items, fewest missing first. */
export function almostRecipes(
  selected: ReadonlySet<string>,
  recipes: Recipe[] = RECIPES,
): RecipeMatch[] {
  return matchRecipes(selected, recipes)
    .filter((m) => m.missing.length > 0 && m.missing.length <= ALMOST_LIMIT)
    .sort((a, b) => a.missing.length - b.missing.length);
}

function score(goal: Goal, n: Nutrition): number {
  if (goal === "lose") return -n.calories;
  if (goal === "muscle") return n.protein;
  return n.protein + n.fiber - n.sugar / 2;
}

export type DayPlan = Record<Meal, Recipe | null>;

/**
 * One dish per meal from what can be cooked now. Weight loss prefers the lowest
 * calories, muscle gain the highest protein, balanced a protein and fibre mix.
 * A dish is never used for two meals.
 */
export function suggestDayPlan(
  selected: ReadonlySet<string>,
  goal: Goal,
  recipes: Recipe[] = RECIPES,
): DayPlan {
  const ready = readyRecipes(selected, recipes);
  const used = new Set<string>();
  const plan: DayPlan = { breakfast: null, lunch: null, dinner: null, snack: null };
  for (const meal of MEAL_ORDER) {
    const best = ready
      .filter((r) => r.meals.includes(meal) && !used.has(r.id))
      .sort((a, b) => score(goal, b.nutrition) - score(goal, a.nutrition))[0];
    if (best) {
      plan[meal] = best;
      used.add(best.id);
    }
  }
  return plan;
}

export function totalNutrition(recipes: Recipe[]): Nutrition {
  const total: Nutrition = { calories: 0, protein: 0, carbs: 0, sugar: 0, fat: 0, fiber: 0 };
  for (const r of recipes) {
    total.calories += r.nutrition.calories;
    total.protein += r.nutrition.protein;
    total.carbs += r.nutrition.carbs;
    total.sugar += r.nutrition.sugar;
    total.fat += r.nutrition.fat;
    total.fiber += r.nutrition.fiber;
  }
  return total;
}
