import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { FoodSearch } from "@/components/FoodSearch";
import { NutritionDisplay } from "@/components/NutritionDisplay";
import { MealTracker } from "@/components/MealTracker";
import { Testimonials } from "@/components/Testimonials";
import { FoodItem } from "@/types/food";
import { ArrowUp } from "lucide-react";

export default function Index() {
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="min-h-screen bg-[#222222] text-white">
      <Header />

      {/* Hero */}
      <Hero />

      {/* ─── Analyze Section ─── */}
      <section id="analyze" className="relative py-24">
        {/* subtle top border glow */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />

        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="section-label">Analyze</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Deep Dive Into <span className="gradient-text">Every Bite</span>
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-white/40">
              Search 20+ whole foods, view detailed macro &amp; micro breakdowns, and
              make informed nutrition choices instantly.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left: Search */}
            <div className="animate-[fade-in-up_0.6s_ease_both]">
              <FoodSearch
                onSelectFood={setSelectedFood}
                selectedFood={selectedFood}
              />
            </div>

            {/* Right: Nutrition */}
            <div className="animate-[fade-in-up_0.6s_0.15s_ease_both]">
              {selectedFood ? (
                <NutritionDisplay food={selectedFood} />
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-16 text-center">
                  <span className="mb-4 text-6xl animate-[float_3s_ease-in-out_infinite]">
                    🥗
                  </span>
                  <p className="text-sm font-medium text-white/50">
                    Select a food to see its nutrition
                  </p>
                  <p className="mt-1 text-xs text-white/25">
                    Browse or search from 20+ foods in the database
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Video Showcase ─── */}
      <section className="relative py-0">
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="relative overflow-hidden rounded-3xl border border-white/5">
            {/* Gradient overlays */}
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#222222] via-transparent to-[#222222]/40" />
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#222222]/30 via-transparent to-[#222222]/30" />

            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full aspect-[21/9] object-cover"
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>

            {/* Overlay text */}
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <div className="text-center">
                <p className="section-label mb-3">Experience</p>
                <h3 className="text-2xl font-bold text-white md:text-4xl">
                  Food is not just fuel.
                  <br />
                  <span className="text-white/40">It's information.</span>
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <Features />

      {/* ─── Track Section ─── */}
      <section id="track" className="relative py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />

        {/* Parallax video strip */}
        <div className="absolute inset-0 -z-10 overflow-hidden opacity-[0.04]">
          <video autoPlay muted loop playsInline className="h-full w-full object-cover">
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <span className="section-label">Track</span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Your Daily <span className="gradient-text">Meal Log</span>
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-white/40">
              Organize breakfast, lunch, dinner &amp; snacks. Watch your macro goals
              fill up in real time.
            </p>
          </div>

          <div className="mx-auto max-w-2xl animate-[fade-in-up_0.6s_ease_both]">
            <MealTracker />
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <Testimonials />

      {/* ─── Footer ─── */}
      <footer className="relative border-t border-white/5 py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
            {/* Brand */}
            <div className="text-center sm:text-left">
              <span className="text-lg font-bold tracking-tight text-white">
                Nutri<span className="text-emerald-400">Lens</span>
              </span>
              <p className="mt-1 text-xs text-white/25">
                Premium food analytics — designed for the mindful eater.
              </p>
            </div>

            {/* Links */}
            <nav className="flex gap-6 text-xs text-white/30">
              {["Overview", "Analyze", "Features", "Track"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="transition-colors hover:text-emerald-400"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/40 transition-all hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 border-t border-white/5 pt-6 text-center text-[11px] text-white/15">
            &copy; {new Date().getFullYear()} NutriLens. Crafted with precision.
          </div>
        </div>
      </footer>
    </div>
  );
}
