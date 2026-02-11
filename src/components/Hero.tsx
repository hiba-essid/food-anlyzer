import { useState, useEffect, useRef } from "react";
import { ArrowDown, Play, Pause, Volume2, VolumeX } from "lucide-react";

export function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 400);
    return () => clearTimeout(t);
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPaused(false);
    } else {
      videoRef.current.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(videoRef.current.muted);
  };

  return (
    <section id="overview" className="relative h-screen w-full overflow-hidden">
      {/* ── Fullscreen Background Video ── */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        onCanPlayThrough={() => setLoaded(true)}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#222222]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

      {/* Subtle emerald vignette */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-emerald-500/5 blur-[150px]" />
      </div>

      {/* Grain overlay for cinematic feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")', backgroundRepeat: 'repeat' }} />

      {/* ── Content ── */}
      <div
        className={`relative z-10 flex h-full flex-col items-center justify-center px-4 text-center transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Badge */}
        <div className="animate-fade-in mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-sm px-5 py-2 text-xs font-medium text-white/70">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          AI-Powered Nutrition Analysis
        </div>

        {/* Heading */}
        <h1 className="animate-fade-in-up max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl lg:text-8xl">
          Nutrition,{" "}
          <span className="gradient-text">Reimagined.</span>
        </h1>

        <p className="animate-fade-in-up delay-200 mt-6 max-w-lg text-base leading-relaxed text-white/60 md:text-lg opacity-0">
          Search real foods. Visualize every macro &amp; micro. Track meals with
          precision — all in a premium experience.
        </p>

        {/* Stats row */}
        <div className="animate-fade-in-up delay-400 mt-10 flex items-center gap-6 md:gap-10 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-sm px-8 py-4 opacity-0">
          <StatBlock value="20+" label="FOODS" />
          <div className="h-8 w-px bg-white/10" />
          <StatBlock value="7" label="CATEGORIES" />
          <div className="h-8 w-px bg-white/10" />
          <StatBlock value="14" label="NUTRIENTS" />
        </div>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up delay-600 mt-10 flex items-center gap-4 opacity-0">
          <a
            href="#analyze"
            className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_40px_rgba(34,197,94,0.35)] hover:scale-[1.02] active:scale-[0.98]"
          >
            Start Analyzing
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm px-7 py-3.5 text-sm font-medium text-white/80 transition-all hover:bg-white/10 hover:border-white/25"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* ── Video Controls (bottom-right) ── */}
      <div className="absolute bottom-8 right-8 z-20 flex items-center gap-2">
        <button
          onClick={togglePlay}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 backdrop-blur-sm text-white/60 transition-all hover:bg-black/60 hover:text-white"
          aria-label={paused ? "Play video" : "Pause video"}
        >
          {paused ? <Play className="h-4 w-4 ml-0.5" /> : <Pause className="h-4 w-4" />}
        </button>
        <button
          onClick={toggleMute}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 backdrop-blur-sm text-white/60 transition-all hover:bg-black/60 hover:text-white"
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-700 opacity-0">
        <div className="h-10 w-px bg-gradient-to-b from-transparent to-white/30" />
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <div className="h-1.5 w-1 rounded-full bg-white/60 animate-[scroll-dot_1.5s_ease-in-out_infinite]" />
        </div>
        <p className="text-[9px] uppercase tracking-[0.25em] text-white/30">Scroll</p>
      </div>
    </section>
  );
}

function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <p className="text-xl font-bold text-white md:text-2xl">{value}</p>
      <p className="mt-0.5 text-[9px] font-medium tracking-[0.2em] text-white/40">
        {label}
      </p>
    </div>
  );
}
