import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FoodItem } from "@/types/food";
import { MacroChart } from "./MacroChart";
import {
  Flame,
  Beef,
  Wheat,
  Droplets,
  Leaf,
  Candy,
  Heart,
  Pill,
  Zap,
} from "lucide-react";

interface NutritionDisplayProps {
  food: FoodItem;
}

const dailyValues = {
  calories: 2000,
  protein: 50,
  carbs: 275,
  fat: 78,
  fiber: 28,
  sugar: 50,
  sodium: 2300,
  cholesterol: 300,
  vitaminA: 100,
  vitaminC: 100,
  vitaminD: 100,
  calcium: 100,
  iron: 100,
  potassium: 4700,
};

export function NutritionDisplay({ food }: NutritionDisplayProps) {
  const { nutrients } = food;

  const macroData = [
    { name: "Protein", value: nutrients.protein, color: "#FF6B6B" },
    { name: "Carbs", value: nutrients.carbs, color: "#4ECDC4" },
    { name: "Fat", value: nutrients.fat, color: "#FFE66D" },
  ];

  const getDVPercent = (value: number, dv: number) =>
    Math.round((value / dv) * 100);

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <span className="text-5xl">{food.image}</span>
        <div>
          <h2 className="text-2xl font-bold text-white">{food.name}</h2>
          <p className="text-sm text-white/40">{food.servingSize}</p>
          <div className="mt-2 flex items-center gap-2">
            <Badge className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-xs">
              {food.category}
            </Badge>
            {food.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="outline" className="border-white/10 text-white/40 text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <Separator className="bg-white/5" />

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-white/5 border border-white/5">
          <TabsTrigger value="overview" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400 text-white/40">Overview</TabsTrigger>
          <TabsTrigger value="macros" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400 text-white/40">Macros</TabsTrigger>
          <TabsTrigger value="vitamins" className="data-[state=active]:bg-emerald-500/20 data-[state=active]:text-emerald-400 text-white/40">Vitamins</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-4">
          <div className="grid gap-3">
            {/* Calories */}
            <Card className="border-white/5 bg-gradient-to-r from-orange-500/5 to-red-500/5">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20">
                  <Flame className="h-6 w-6 text-orange-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white/40">Calories</p>
                  <p className="text-2xl font-bold text-white">{nutrients.calories}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/30">Daily Value</p>
                  <p className="text-lg font-semibold text-orange-400">
                    {getDVPercent(nutrients.calories, dailyValues.calories)}%
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Macro Summary */}
            <div className="grid grid-cols-3 gap-3">
              <MacroCard
                icon={<Beef className="h-5 w-5" />}
                label="Protein"
                value={nutrients.protein}
                unit="g"
                color="#FF6B6B"
                percent={getDVPercent(nutrients.protein, dailyValues.protein)}
              />
              <MacroCard
                icon={<Wheat className="h-5 w-5" />}
                label="Carbs"
                value={nutrients.carbs}
                unit="g"
                color="#4ECDC4"
                percent={getDVPercent(nutrients.carbs, dailyValues.carbs)}
              />
              <MacroCard
                icon={<Droplets className="h-5 w-5" />}
                label="Fat"
                value={nutrients.fat}
                unit="g"
                color="#FFE66D"
                percent={getDVPercent(nutrients.fat, dailyValues.fat)}
              />
            </div>

            {/* Other Nutrients */}
            <Card className="border-white/5 bg-white/[0.02]">
              <CardContent className="grid gap-3 p-4">
                <NutrientRow
                  icon={<Leaf className="h-4 w-4 text-green-400" />}
                  label="Fiber"
                  value={`${nutrients.fiber}g`}
                  percent={getDVPercent(nutrients.fiber, dailyValues.fiber)}
                />
                <NutrientRow
                  icon={<Candy className="h-4 w-4 text-pink-400" />}
                  label="Sugar"
                  value={`${nutrients.sugar}g`}
                  percent={getDVPercent(nutrients.sugar, dailyValues.sugar)}
                />
                <NutrientRow
                  icon={<Zap className="h-4 w-4 text-yellow-400" />}
                  label="Sodium"
                  value={`${nutrients.sodium}mg`}
                  percent={getDVPercent(nutrients.sodium, dailyValues.sodium)}
                />
                <NutrientRow
                  icon={<Heart className="h-4 w-4 text-red-400" />}
                  label="Cholesterol"
                  value={`${nutrients.cholesterol}mg`}
                  percent={getDVPercent(nutrients.cholesterol, dailyValues.cholesterol)}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Macros Tab */}
        <TabsContent value="macros" className="mt-4">
          <Card className="border-white/5 bg-white/[0.02]">
            <CardHeader>
              <CardTitle className="text-base text-white">Macronutrient Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <MacroChart data={macroData} calories={nutrients.calories} />
              <div className="mt-4 grid gap-2">
                {macroData.map((macro) => {
                  const caloriesFrom =
                    macro.name === "Fat"
                      ? macro.value * 9
                      : macro.value * 4;
                  return (
                    <div key={macro.name} className="flex items-center gap-3">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: macro.color }}
                      />
                      <span className="flex-1 text-sm text-white/70">{macro.name}</span>
                      <span className="text-sm font-medium text-white">{macro.value}g</span>
                      <span className="text-xs text-white/30">
                        ({Math.round(caloriesFrom)} kcal)
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vitamins Tab */}
        <TabsContent value="vitamins" className="mt-4">
          <Card className="border-white/5 bg-white/[0.02]">
            <CardHeader>
              <CardTitle className="text-base text-white">Vitamins & Minerals</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <VitaminRow icon={<Pill className="h-4 w-4 text-orange-400" />} label="Vitamin A" percent={nutrients.vitaminA} />
              <VitaminRow icon={<Pill className="h-4 w-4 text-yellow-400" />} label="Vitamin C" percent={nutrients.vitaminC} />
              <VitaminRow icon={<Pill className="h-4 w-4 text-blue-400" />} label="Vitamin D" percent={nutrients.vitaminD} />
              <VitaminRow icon={<Pill className="h-4 w-4 text-gray-400" />} label="Calcium" percent={nutrients.calcium} />
              <VitaminRow icon={<Pill className="h-4 w-4 text-red-400" />} label="Iron" percent={nutrients.iron} />
              <VitaminRow icon={<Pill className="h-4 w-4 text-purple-400" />} label="Potassium" percent={getDVPercent(nutrients.potassium, dailyValues.potassium)} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MacroCard({
  icon,
  label,
  value,
  unit,
  color,
  percent,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit: string;
  color: string;
  percent: number;
}) {
  return (
    <Card className="border-white/5 bg-white/[0.02]">
      <CardContent className="flex flex-col items-center p-3">
        <div
          className="mb-1 flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${color}15`, color }}
        >
          {icon}
        </div>
        <p className="text-xs text-white/40">{label}</p>
        <p className="text-lg font-bold text-white">
          {value}
          <span className="text-xs font-normal text-white/40">{unit}</span>
        </p>
        <p className="text-[10px] text-white/25">{percent}% DV</p>
      </CardContent>
    </Card>
  );
}

function NutrientRow({
  icon,
  label,
  value,
  percent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  percent: number;
}) {
  return (
    <div className="flex items-center gap-3">
      {icon}
      <span className="flex-1 text-sm text-white/60">{label}</span>
      <span className="text-sm font-medium text-white">{value}</span>
      <div className="w-20">
        <Progress value={Math.min(percent, 100)} className="h-1.5 bg-white/5" />
      </div>
      <span className="w-10 text-right text-xs text-white/30">
        {percent}%
      </span>
    </div>
  );
}

function VitaminRow({
  icon,
  label,
  percent,
}: {
  icon: React.ReactNode;
  label: string;
  percent: number;
}) {
  return (
    <div className="flex items-center gap-3">
      {icon}
      <span className="flex-1 text-sm text-white/60">{label}</span>
      <div className="w-32">
        <Progress value={Math.min(percent, 100)} className="h-1.5 bg-white/5" />
      </div>
      <span className="w-12 text-right text-xs font-medium text-white/40">
        {percent}% DV
      </span>
    </div>
  );
}
