export interface NutrientInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
  cholesterol: number;
  vitaminA: number;
  vitaminC: number;
  vitaminD: number;
  calcium: number;
  iron: number;
  potassium: number;
}

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  servingSize: string;
  servingGrams: number;
  nutrients: NutrientInfo;
  image: string;
  tags: string[];
}

export type FoodCategory =
  | "fruits"
  | "vegetables"
  | "grains"
  | "protein"
  | "dairy"
  | "snacks"
  | "beverages";

export interface MealEntry {
  id: string;
  foodId: string;
  mealType: MealType;
  servings: number;
  timestamp: Date;
}

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface DailyGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}
