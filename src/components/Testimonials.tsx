import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "This feels like a premium tool for nutrition. The macro charts alone replaced three apps I was juggling. Finally, clarity in one place.",
    name: "Sophia M.",
    role: "FITNESS COACH",
  },
  {
    quote:
      "The dark UI is gorgeous, and the nutrient tracking is ridiculously detailed. I use it every morning to plan my meals for the day.",
    name: "David K.",
    role: "PRODUCT DESIGNER",
  },
  {
    quote:
      "I tried it for the interface, now I come back for the data. The vitamin breakdown per food is something I haven't found anywhere else.",
    name: "Priya R.",
    role: "NUTRITIONIST",
  },
];

const brands = [
  "WELLNESS HUB",
  "FITLAB STUDIO",
  "ORGANIC KITCHEN",
  "HEALTH FIRST",
  "NUTRI CLINIC",
  "DAILY GREENS",
  "VITALITY CO",
  "CLEAN EATS",
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/4 h-[350px] w-[350px] rounded-full bg-emerald-500/3 blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-6xl px-6">
        {/* Trusted by ticker */}
        <div className="mb-16">
          <p className="section-label mb-6 text-center">TRUSTED BY</p>
          <h3 className="text-center text-lg font-semibold text-white/80 mb-8">
            Used by nutrition professionals across the industry.
          </h3>
          <div className="relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#222222] to-transparent" />
            <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#222222] to-transparent" />
            <div className="animate-marquee flex gap-12 whitespace-nowrap py-4">
              {[...brands, ...brands].map((brand, i) => (
                <span
                  key={i}
                  className="text-sm font-semibold tracking-wider text-white/15"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Section header */}
        <p className="section-label mb-4">TESTIMONIALS</p>
        <h2 className="mb-12 text-3xl font-bold text-white md:text-4xl">
          Loved by people who care about <br className="hidden md:block" />
          nutrition and precision.
        </h2>

        {/* Testimonial cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="premium-card flex flex-col rounded-2xl border border-white/5 bg-white/[0.02] p-8"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-emerald-400 text-emerald-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mb-6 flex-1 text-sm leading-relaxed text-white/60">
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="border-t border-white/5 pt-4">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-[11px] font-medium tracking-wider text-white/30">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
