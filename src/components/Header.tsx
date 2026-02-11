import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

const navLinks = [
  { href: "#overview", label: "Overview" },
  { href: "#analyze", label: "Analyze" },
  { href: "#features", label: "Features" },
  { href: "#track", label: "Track" },
  { href: "#testimonials", label: "Testimonials" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Navigation */}
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-white/[0.03] backdrop-blur-xl border-b border-white/[0.06]"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <img src="/image.png" alt="NutriLens" className="h-8 w-8 rounded-lg object-contain transition-transform duration-300 group-hover:scale-110" />
            <span className="text-sm font-bold tracking-tight text-white">
              NutriLens
            </span>
          </a>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-white transition-all duration-300 hover:bg-white/10 hover:scale-105"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#analyze"
            className="rounded-lg bg-white text-black border border-white px-5 py-1.5 text-xs font-semibold transition-all duration-300 hover:bg-transparent hover:text-white hover:border-white/60 hover:scale-105"
          >
            GET STARTED
          </a>
        </div>
      </header>
    </>
  );
}
