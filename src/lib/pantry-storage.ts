// The only place that reads or writes the visitor's saved kitchen items.
// Kept in this browser for now; swap these two functions to move it to a database.
import type { Goal } from "./planner";

const KEY = "fitindia.pantry.v1";

export interface SavedPantry {
  selected: string[];
  goal: Goal;
}

const GOALS: Goal[] = ["balanced", "lose", "muscle"];

export function loadPantry(): SavedPantry | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return null;
    const rec = data as Record<string, unknown>;
    const selected = Array.isArray(rec["selected"])
      ? rec["selected"].filter((x): x is string => typeof x === "string")
      : [];
    const goal = GOALS.find((g) => g === rec["goal"]) ?? "balanced";
    return { selected, goal };
  } catch {
    return null;
  }
}

export function savePantry(data: SavedPantry): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage can be unavailable (private mode); the planner still works for this visit.
  }
}
