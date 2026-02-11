import { useState } from "react";
import { Plus, Trash2, Coffee, Sun, Moon, Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FoodItem, MealEntry, MealType, DailyGoals } from "@/types/food";
import { foodDatabase } from "@/data/foods";
import { FoodSearch } from "./FoodSearch";

const defaultGoals: DailyGoals = {
  calories: 2000,
  protein: 50,
  carbs: 275,
  fat: 78,
};

const mealTypeConfig: Record<
  MealType,
  { label: string; icon: React.ReactNode; color: string }
> = {
  breakfast: {
    label: "Breakfast",
    icon: <Coffee className="h-4 w-4" />,
    color: "#F59E0B",
  },
  lunch: {
    label: "Lunch",
    icon: <Sun className="h-4 w-4" />,
    color: "#3B82F6",
  },
  dinner: {
    label: "Dinner",
    icon: <Moon className="h-4 w-4" />,
    color: "#8B5CF6",
  },
  snack: {
    label: "Snack",
    icon: <Cookie className="h-4 w-4" />,
    color: "#EC4899",
  },
};

export function MealTracker() {
  const [meals, setMeals] = useState<MealEntry[]>([]);
  const [activeMealType, setActiveMealType] = useState<MealType>("breakfast");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchFood, setSearchFood] = useState<FoodItem | null>(null);

  const addMeal = (food: FoodItem) => {
    const entry: MealEntry = {
      id: Date.now().toString(),
      foodId: food.id,
      mealType: activeMealType,
      servings: 1,
      timestamp: new Date(),
    };
    setMeals((prev) => [...prev, entry]);
    setDialogOpen(false);
    setSearchFood(null);
  };

  const removeMeal = (id: string) => {
    setMeals((prev) => prev.filter((m) => m.id !== id));
  };

  const getFoodById = (id: string) =>
    foodDatabase.find((f) => f.id === id);

  const totals = meals.reduce(
    (acc, meal) => {
      const food = getFoodById(meal.foodId);
      if (!food) return acc;
      return {
        calories: acc.calories + food.nutrients.calories * meal.servings,
        protein: acc.protein + food.nutrients.protein * meal.servings,
        carbs: acc.carbs + food.nutrients.carbs * meal.servings,
        fat: acc.fat + food.nutrients.fat * meal.servings,
      };
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const mealsByType = (type: MealType) =>
    meals.filter((m) => m.mealType === type);

  return (
    <div className="flex flex-col gap-4">
      {/* Daily Summary */}
      <Card className="border-white/5 bg-gradient-to-br from-emerald-500/5 to-blue-500/5">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-white">Today's Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-3">
            <SummaryItem label="Calories" current={totals.calories} goal={defaultGoals.calories} unit="kcal" color="#F97316" />
            <SummaryItem label="Protein" current={Math.round(totals.protein)} goal={defaultGoals.protein} unit="g" color="#FF6B6B" />
            <SummaryItem label="Carbs" current={Math.round(totals.carbs)} goal={defaultGoals.carbs} unit="g" color="#4ECDC4" />
            <SummaryItem label="Fat" current={Math.round(totals.fat)} goal={defaultGoals.fat} unit="g" color="#FFE66D" />
          </div>
        </CardContent>
      </Card>

      {/* Meal Sections */}
      {(Object.keys(mealTypeConfig) as MealType[]).map((type) => {
        const config = mealTypeConfig[type];
        const typeMeals = mealsByType(type);
        const typeCalories = typeMeals.reduce((sum, m) => {
          const food = getFoodById(m.foodId);
          return sum + (food ? food.nutrients.calories * m.servings : 0);
        }, 0);

        return (
          <Card key={type} className="border-white/5 bg-white/[0.02]">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      backgroundColor: `${config.color}10`,
                      borderColor: `${config.color}20`,
                      color: config.color,
                    }}
                  >
                    {config.icon}
                  </div>
                  <div>
                    <CardTitle className="text-sm text-white">{config.label}</CardTitle>
                    {typeMeals.length > 0 && (
                      <p className="text-xs text-white/30">
                        {typeCalories} kcal
                      </p>
                    )}
                  </div>
                </div>
                <Dialog
                  open={dialogOpen && activeMealType === type}
                  onOpenChange={(open) => {
                    setDialogOpen(open);
                    if (open) setActiveMealType(type);
                    if (!open) setSearchFood(null);
                  }}
                >
                  <DialogTrigger asChild>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-white/40 hover:text-emerald-400 hover:bg-emerald-500/10">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md border-white/10 bg-[#111] text-white">
                    <DialogHeader>
                      <DialogTitle className="text-white">
                        Add to {config.label}
                      </DialogTitle>
                    </DialogHeader>
                    <FoodSearch
                      onSelectFood={addMeal}
                      selectedFood={searchFood}
                    />
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            {typeMeals.length > 0 && (
              <CardContent className="pt-0">
                <div className="grid gap-2">
                  {typeMeals.map((meal) => {
                    const food = getFoodById(meal.foodId);
                    if (!food) return null;
                    return (
                      <div
                        key={meal.id}
                        className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-2"
                      >
                        <span className="text-xl">{food.image}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">
                            {food.name}
                          </p>
                          <p className="text-xs text-white/30">
                            {food.servingSize}
                          </p>
                        </div>
                        <Badge variant="outline" className="shrink-0 text-xs border-white/10 text-white/50">
                          {food.nutrients.calories} kcal
                        </Badge>
                        <button
                          title="Remove item"
                          onClick={() => removeMeal(meal.id)}
                          className="shrink-0 rounded p-1 text-white/20 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            )}
            {typeMeals.length === 0 && (
              <CardContent className="pt-0">
                <p className="text-center text-xs text-white/20 py-2">
                  No items yet — tap + to add
                </p>
              </CardContent>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function SummaryItem({
  label,
  current,
  goal,
  unit,
  color,
}: {
  label: string;
  current: number;
  goal: number;
  unit: string;
  color: string;
}) {
  const percent = Math.min(Math.round((current / goal) * 100), 100);

  return (
    <div className="flex flex-col items-center gap-1">
      <p className="text-[10px] text-white/30">{label}</p>
      <p className="text-sm font-bold text-white">
        {current}
        <span className="text-[10px] font-normal text-white/25">
          /{goal}{unit}
        </span>
      </p>
      <div className="w-full">
        <Progress
          value={percent}
          className="h-1.5 bg-white/5"
        />
      </div>
    </div>
  );
}
