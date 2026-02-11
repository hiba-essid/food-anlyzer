import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { foodDatabase, categoryColors } from "@/data/foods";
import { FoodItem, FoodCategory } from "@/types/food";

interface FoodSearchProps {
  onSelectFood: (food: FoodItem) => void;
  selectedFood: FoodItem | null;
}

const categories: { value: FoodCategory | "all"; label: string; emoji: string }[] = [
  { value: "all", label: "All", emoji: "🍽️" },
  { value: "fruits", label: "Fruits", emoji: "🍎" },
  { value: "vegetables", label: "Vegetables", emoji: "🥬" },
  { value: "grains", label: "Grains", emoji: "🌾" },
  { value: "protein", label: "Protein", emoji: "🥩" },
  { value: "dairy", label: "Dairy", emoji: "🧀" },
  { value: "snacks", label: "Snacks", emoji: "🥜" },
  { value: "beverages", label: "Beverages", emoji: "🥤" },
];

export function FoodSearch({ onSelectFood, selectedFood }: FoodSearchProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FoodCategory | "all">("all");

  const filteredFoods = useMemo(() => {
    return foodDatabase.filter((food) => {
      const matchesQuery =
        food.name.toLowerCase().includes(query.toLowerCase()) ||
        food.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));
      const matchesCategory =
        activeCategory === "all" || food.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [query, activeCategory]);

  return (
    <div className="flex flex-col gap-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
        <Input
          placeholder="Search foods... (e.g., banana, high-protein)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border-white/10 bg-white/5 pl-10 pr-10 text-white placeholder:text-white/25 focus:border-emerald-500/50 focus:ring-emerald-500/20"
        />
        {query && (
          <button
            title="Clear search"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
              activeCategory === cat.value
                ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20"
                : "border border-white/10 bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70"
            }`}
          >
            <span>{cat.emoji}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Food List */}
      <ScrollArea className="h-[420px] rounded-xl border border-white/5 bg-white/[0.02]">
        <div className="p-2">
          {filteredFoods.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-white/30">
              <Search className="mb-3 h-8 w-8 opacity-40" />
              <p className="text-sm font-medium">No foods found</p>
              <p className="text-xs text-white/20">Try a different search term</p>
            </div>
          ) : (
            <div className="grid gap-2">
              {filteredFoods.map((food) => (
                <button
                  key={food.id}
                  onClick={() => onSelectFood(food)}
                  className={`premium-card flex items-center gap-3 rounded-xl p-3 text-left transition-all ${
                    selectedFood?.id === food.id
                      ? "bg-emerald-500/10 border border-emerald-500/30 ring-1 ring-emerald-500/20"
                      : "border border-transparent bg-white/[0.02] hover:bg-white/[0.05]"
                  }`}
                >
                  <span className="text-3xl">{food.image}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-white">{food.name}</p>
                    <p className="text-xs text-white/30 truncate">
                      {food.servingSize}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {food.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="inline-block rounded-full border border-white/5 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-white/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-emerald-400">
                      {food.nutrients.calories}
                    </p>
                    <p className="text-[10px] font-medium text-white/25">kcal</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>

      <p className="text-center text-xs font-medium text-white/25">
        {filteredFoods.length} food{filteredFoods.length !== 1 ? "s" : ""} found
      </p>
    </div>
  );
}
