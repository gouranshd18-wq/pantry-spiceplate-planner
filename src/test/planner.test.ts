import { describe, expect, it } from "vitest";

import { ALL_INGREDIENTS, RECIPES } from "@/lib/foods";
import { almostRecipes, readyRecipes, suggestDayPlan, totalNutrition } from "@/lib/planner";

const ids = (list: { id: string }[]) => list.map((r) => r.id);

describe("diet planner", () => {
  it("only uses ingredients the picker offers", () => {
    const known = new Set(ALL_INGREDIENTS.map((i) => i.id));
    for (const r of RECIPES) {
      for (const id of [...r.needs, ...r.goodWith]) expect(known.has(id), `${r.id}: ${id}`).toBe(true);
    }
  });

  it("suggests a dish only when every needed item is at home", () => {
    expect(readyRecipes(new Set())).toEqual([]);
    expect(ids(readyRecipes(new Set(["rice", "curd"])))).toEqual(["curd-rice"]);
    expect(ids(readyRecipes(new Set(["rice"])))).toEqual([]);
  });

  it("lists dishes missing one or two items as almost there", () => {
    const almost = almostRecipes(new Set(["rice"]));
    const curdRice = almost.find((m) => m.recipe.id === "curd-rice");
    expect(curdRice?.missing).toEqual(["curd"]);
    expect(almost.every((m) => m.missing.length >= 1 && m.missing.length <= 2)).toBe(true);
  });

  it("picks lower calories for weight loss and higher protein for muscle gain", () => {
    const all = new Set(ALL_INGREDIENTS.map((i) => i.id));
    const lose = suggestDayPlan(all, "lose");
    const muscle = suggestDayPlan(all, "muscle");
    expect(lose.snack?.id).toBe("kachumber");
    expect(muscle.breakfast?.id).toBe("egg-bhurji");
    const loseTotal = totalNutrition(Object.values(lose).filter((r) => r !== null));
    const muscleTotal = totalNutrition(Object.values(muscle).filter((r) => r !== null));
    expect(loseTotal.calories).toBeLessThan(muscleTotal.calories);
    expect(muscleTotal.protein).toBeGreaterThan(loseTotal.protein);
  });

  it("never repeats a dish across meals and leaves a meal empty when nothing fits", () => {
    const plan = suggestDayPlan(new Set(["rice", "curd"]), "balanced");
    expect(plan.lunch?.id).toBe("curd-rice");
    expect(plan.dinner).toBeNull();
    expect(plan.breakfast).toBeNull();
  });

  it("adds up nutrition across dishes", () => {
    const two = RECIPES.filter((r) => r.id === "curd-rice" || r.id === "raita");
    expect(totalNutrition(two)).toMatchObject({ calories: 380, protein: 13, sugar: 11 });
  });
});
