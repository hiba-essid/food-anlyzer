import { Leaf, BarChart3, Shield, Zap } from "lucide-react";

const features = [
  {
    icon: <Leaf className="h-5 w-5" />,
    title: "Precise Nutrient Data",
    description:
      "Every food tracks 14 nutrients including macros, vitamins, and minerals with daily value percentages for confident dietary planning.",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Visual Macro Breakdown",
    description:
      "Interactive donut charts and progress bars make complex nutrition data immediately understandable at a glance.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Smart Meal Tracking",
    description:
      "Log breakfast, lunch, dinner, and snacks with real-time calorie and macro totals that update as you build your day.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Instant Search",
    description:
      "Find any food in milliseconds. Search by name, category, or nutritional tags like 'high-protein' or 'low-calorie'.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-emerald-500/3 blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-6xl px-6">
        {/* Section header  */}
        <div className="mb-16 max-w-2xl">
          <p className="section-label mb-4">INFORMATION ABOUT NUTRILENS</p>
          <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">
            What Makes It Premium
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/40">
            Every nutrient is measured, every chart is purposeful, and every
            interaction is designed so you understand your food — not just count
            calories.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={index}
              className="premium-card group rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-base font-semibold text-white">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/40">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
