// All food data for the planner lives here. Nutrition values are approximate, per serving.

export type Meal = "breakfast" | "lunch" | "dinner" | "snack";

export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  sugar: number;
  fat: number;
  fiber: number;
}

export interface Ingredient {
  id: string;
  name: string;
}

export interface IngredientGroup {
  title: string;
  items: Ingredient[];
}

export interface Recipe {
  id: string;
  name: string;
  meals: Meal[];
  minutes: number;
  needs: string[];
  goodWith: string[];
  method: string;
  nutrition: Nutrition;
}

export const INGREDIENT_GROUPS: IngredientGroup[] = [
  {
    title: "Grains & flours",
    items: [
      { id: "rice", name: "Rice" },
      { id: "atta", name: "Wheat flour (atta)" },
      { id: "poha", name: "Poha" },
      { id: "oats", name: "Oats" },
      { id: "suji", name: "Suji (rava)" },
      { id: "besan", name: "Besan" },
      { id: "bread", name: "Bread" },
    ],
  },
  {
    title: "Dals & pulses",
    items: [
      { id: "moong-dal", name: "Moong dal" },
      { id: "toor-dal", name: "Toor dal" },
      { id: "chana", name: "Chickpeas (chana)" },
      { id: "rajma", name: "Rajma" },
      { id: "sprouts", name: "Moong sprouts" },
    ],
  },
  {
    title: "Vegetables",
    items: [
      { id: "onion", name: "Onion" },
      { id: "tomato", name: "Tomato" },
      { id: "potato", name: "Potato" },
      { id: "spinach", name: "Spinach (palak)" },
      { id: "cauliflower", name: "Cauliflower" },
      { id: "carrot", name: "Carrot" },
      { id: "peas", name: "Green peas" },
      { id: "cucumber", name: "Cucumber" },
      { id: "lemon", name: "Lemon" },
      { id: "coriander", name: "Coriander" },
    ],
  },
  {
    title: "Dairy & eggs",
    items: [
      { id: "milk", name: "Milk" },
      { id: "curd", name: "Curd (dahi)" },
      { id: "paneer", name: "Paneer" },
      { id: "eggs", name: "Eggs" },
      { id: "ghee", name: "Ghee" },
    ],
  },
  {
    title: "Fruits & nuts",
    items: [
      { id: "banana", name: "Banana" },
      { id: "apple", name: "Apple" },
      { id: "peanuts", name: "Peanuts" },
      { id: "almonds", name: "Almonds" },
    ],
  },
];

export const ALL_INGREDIENTS: Ingredient[] = INGREDIENT_GROUPS.flatMap((g) => g.items);

export function ingredientName(id: string): string {
  return ALL_INGREDIENTS.find((i) => i.id === id)?.name ?? id;
}

const n = (
  calories: number,
  protein: number,
  carbs: number,
  sugar: number,
  fat: number,
  fiber: number,
): Nutrition => ({ calories, protein, carbs, sugar, fat, fiber });

export const RECIPES: Recipe[] = [
  {
    id: "poha",
    name: "Vegetable Poha",
    meals: ["breakfast"],
    minutes: 15,
    needs: ["poha", "onion", "peanuts"],
    goodWith: ["potato", "lemon", "coriander"],
    method: "Rinse poha, sauté onion and peanuts with mustard seeds and turmeric, toss together.",
    nutrition: n(270, 6, 45, 3, 8, 3),
  },
  {
    id: "upma",
    name: "Vegetable Upma",
    meals: ["breakfast"],
    minutes: 20,
    needs: ["suji", "onion"],
    goodWith: ["carrot", "peas"],
    method: "Roast suji, cook with sautéed onion and vegetables in hot water until fluffy.",
    nutrition: n(250, 6, 40, 3, 7, 3),
  },
  {
    id: "besan-chilla",
    name: "Besan Chilla",
    meals: ["breakfast", "snack"],
    minutes: 15,
    needs: ["besan", "onion"],
    goodWith: ["tomato", "coriander"],
    method: "Whisk besan with water, onion and spices, then cook thin like a pancake.",
    nutrition: n(220, 11, 26, 3, 8, 5),
  },
  {
    id: "masala-oats",
    name: "Masala Oats",
    meals: ["breakfast"],
    minutes: 15,
    needs: ["oats", "onion", "tomato"],
    goodWith: ["carrot", "peas"],
    method: "Sauté onion and tomato with spices, add oats and water, simmer until soft.",
    nutrition: n(230, 8, 36, 4, 6, 6),
  },
  {
    id: "egg-bhurji",
    name: "Egg Bhurji with Toast",
    meals: ["breakfast", "dinner"],
    minutes: 10,
    needs: ["eggs", "onion", "tomato", "bread"],
    goodWith: ["coriander"],
    method: "Scramble eggs into sautéed onion and tomato, serve with toasted bread.",
    nutrition: n(330, 18, 28, 4, 16, 3),
  },
  {
    id: "banana-oats",
    name: "Banana Oats Porridge",
    meals: ["breakfast"],
    minutes: 10,
    needs: ["oats", "milk", "banana"],
    goodWith: ["almonds"],
    method: "Simmer oats in milk, top with sliced banana. No added sugar needed.",
    nutrition: n(310, 11, 52, 18, 7, 6),
  },
  {
    id: "aloo-paratha",
    name: "Aloo Paratha with Curd",
    meals: ["breakfast", "lunch"],
    minutes: 30,
    needs: ["atta", "potato", "curd"],
    goodWith: ["coriander", "ghee"],
    method: "Stuff dough with spiced mashed potato, roll and roast, serve with curd.",
    nutrition: n(380, 10, 58, 4, 12, 6),
  },
  {
    id: "moong-dal-rice",
    name: "Moong Dal Tadka with Rice",
    meals: ["lunch", "dinner"],
    minutes: 30,
    needs: ["moong-dal", "rice"],
    goodWith: ["tomato", "onion", "ghee"],
    method: "Pressure cook dal, temper with cumin and garlic, serve over steamed rice.",
    nutrition: n(390, 17, 68, 2, 5, 7),
  },
  {
    id: "dal-roti",
    name: "Toor Dal with Roti",
    meals: ["lunch", "dinner"],
    minutes: 35,
    needs: ["toor-dal", "atta"],
    goodWith: ["tomato", "onion", "ghee"],
    method: "Cook dal until soft, add a simple tadka, serve with fresh rotis.",
    nutrition: n(360, 16, 60, 2, 6, 9),
  },
  {
    id: "khichdi",
    name: "Vegetable Khichdi",
    meals: ["lunch", "dinner"],
    minutes: 30,
    needs: ["rice", "moong-dal", "carrot"],
    goodWith: ["peas", "ghee", "curd"],
    method: "Pressure cook rice, dal and vegetables together with turmeric and cumin.",
    nutrition: n(340, 13, 58, 3, 6, 6),
  },
  {
    id: "rajma-chawal",
    name: "Rajma Chawal",
    meals: ["lunch"],
    minutes: 45,
    needs: ["rajma", "rice", "onion", "tomato"],
    goodWith: ["coriander"],
    method: "Simmer boiled rajma in onion-tomato masala, serve with rice.",
    nutrition: n(430, 17, 76, 4, 6, 11),
  },
  {
    id: "chana-masala",
    name: "Chana Masala with Roti",
    meals: ["lunch", "dinner"],
    minutes: 40,
    needs: ["chana", "onion", "tomato", "atta"],
    goodWith: ["lemon", "coriander"],
    method: "Cook boiled chickpeas in a spiced onion-tomato gravy, serve with rotis.",
    nutrition: n(420, 17, 66, 6, 9, 13),
  },
  {
    id: "palak-paneer",
    name: "Palak Paneer with Roti",
    meals: ["lunch", "dinner"],
    minutes: 35,
    needs: ["spinach", "paneer", "atta", "onion"],
    goodWith: ["tomato"],
    method: "Blend blanched spinach, cook with onion and spices, add paneer cubes.",
    nutrition: n(450, 22, 42, 5, 22, 7),
  },
  {
    id: "paneer-bhurji",
    name: "Paneer Bhurji with Roti",
    meals: ["lunch", "dinner"],
    minutes: 20,
    needs: ["paneer", "onion", "tomato", "atta"],
    goodWith: ["peas", "coriander"],
    method: "Crumble paneer into sautéed onion and tomato, serve with rotis.",
    nutrition: n(440, 23, 40, 5, 21, 6),
  },
  {
    id: "aloo-gobi",
    name: "Aloo Gobi with Roti",
    meals: ["lunch", "dinner"],
    minutes: 30,
    needs: ["potato", "cauliflower", "atta"],
    goodWith: ["tomato", "coriander"],
    method: "Cook potato and cauliflower with turmeric and cumin, serve with rotis.",
    nutrition: n(340, 9, 56, 5, 9, 8),
  },
  {
    id: "egg-curry",
    name: "Egg Curry with Rice",
    meals: ["lunch", "dinner"],
    minutes: 30,
    needs: ["eggs", "onion", "tomato", "rice"],
    goodWith: ["coriander"],
    method: "Simmer boiled eggs in onion-tomato gravy, serve with steamed rice.",
    nutrition: n(440, 19, 56, 5, 15, 3),
  },
  {
    id: "curd-rice",
    name: "Curd Rice",
    meals: ["lunch", "dinner"],
    minutes: 10,
    needs: ["rice", "curd"],
    goodWith: ["cucumber", "coriander"],
    method: "Mix soft cooked rice with curd, finish with a light mustard tempering.",
    nutrition: n(290, 8, 50, 5, 6, 1),
  },
  {
    id: "veg-pulao",
    name: "Vegetable Pulao with Raita",
    meals: ["lunch", "dinner"],
    minutes: 30,
    needs: ["rice", "peas", "carrot", "curd"],
    goodWith: ["onion", "cucumber"],
    method: "Cook rice with vegetables and whole spices, serve with plain raita.",
    nutrition: n(380, 10, 66, 6, 8, 5),
  },
  {
    id: "sprouts-chaat",
    name: "Sprouts Chaat",
    meals: ["snack", "breakfast"],
    minutes: 10,
    needs: ["sprouts", "onion", "tomato", "lemon"],
    goodWith: ["cucumber", "coriander"],
    method: "Toss steamed sprouts with chopped onion, tomato, lemon and chaat masala.",
    nutrition: n(150, 10, 24, 4, 1, 6),
  },
  {
    id: "raita",
    name: "Cucumber Raita",
    meals: ["snack"],
    minutes: 5,
    needs: ["curd", "cucumber"],
    goodWith: ["coriander"],
    method: "Stir grated cucumber into whisked curd with roasted cumin.",
    nutrition: n(90, 5, 8, 6, 4, 1),
  },
  {
    id: "peanut-chaat",
    name: "Roasted Peanut Chaat",
    meals: ["snack"],
    minutes: 10,
    needs: ["peanuts", "onion", "tomato", "lemon"],
    goodWith: ["coriander"],
    method: "Mix roasted peanuts with chopped onion, tomato and a squeeze of lemon.",
    nutrition: n(210, 9, 12, 3, 15, 4),
  },
  {
    id: "apple-almonds",
    name: "Apple with Almonds",
    meals: ["snack"],
    minutes: 2,
    needs: ["apple", "almonds"],
    goodWith: [],
    method: "Slice an apple and enjoy with a small handful of almonds.",
    nutrition: n(190, 5, 24, 16, 10, 6),
  },
  {
    id: "banana-shake",
    name: "Banana Milkshake",
    meals: ["snack"],
    minutes: 5,
    needs: ["banana", "milk"],
    goodWith: ["almonds"],
    method: "Blend banana with chilled milk. Skip the added sugar.",
    nutrition: n(200, 8, 34, 24, 4, 2),
  },
  {
    id: "kachumber",
    name: "Kachumber Salad",
    meals: ["snack"],
    minutes: 5,
    needs: ["cucumber", "tomato", "onion", "lemon"],
    goodWith: ["coriander"],
    method: "Dice cucumber, tomato and onion, dress with lemon and a pinch of salt.",
    nutrition: n(60, 2, 12, 6, 0.5, 3),
  },
  {
    id: "egg-chaat",
    name: "Boiled Egg Chaat",
    meals: ["snack"],
    minutes: 12,
    needs: ["eggs", "onion", "lemon"],
    goodWith: ["coriander", "tomato"],
    method: "Halve boiled eggs, top with onion, lemon juice and chaat masala.",
    nutrition: n(170, 13, 4, 2, 11, 1),
  },
];
