import React from "react";
import { ArrowDownRight } from "lucide-react";
import { HERO, SITE } from "../data/site";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO.image}
          alt="Paesaggio montano d'Abruzzo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink/80" />
      </div>

      {/* Content grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pt-40 md:pt-48 pb-20 grid grid-cols-12 gap-6 min-h-[100svh]">
        <div className="col-span-12 md:col-span-9 lg:col-span-8 flex flex-col justify-end animate-fade-up">
          <span className="overline text-parchment/80 mb-6">
            {HERO.overline}
          </span>
          <h1
            className="font-serif text-parchment leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(2.75rem, 7vw, 6.5rem)" }}
          >
            Cammina, dormi,
            <br />
            <span className="italic font-light">respira l'Abruzzo.</span>
          </h1>
          <p className="mt-8 max-w-xl text-parchment/90 text-lg leading-relaxed font-sans">
            {HERO.body}
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href="/#case"
              data-testid="hero-cta-case"
              className="group inline-flex items-center gap-3 bg-parchment text-forest overline px-7 py-4 hover:bg-terracotta hover:text-parchment transition-colors"
            >
              Scopri le case
              <ArrowDownRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>
            <a
              href="/#prenota"
              data-testid="hero-cta-prenota"
              className="inline-flex items-center gap-3 border border-parchment/40 text-parchment overline px-7 py-4 hover:bg-parchment/10 transition-colors"
            >
              Prenota un soggiorno
            </a>
          </div>
        </div>

        {/* Right column - meta */}
        <div className="hidden md:flex col-span-12 md:col-span-3 lg:col-span-4 items-end justify-end">
          <div className="text-right text-parchment/80 max-w-[260px]">
            <div className="overline text-parchment/60 mb-4">N. 01 / 2026</div>
            <p className="font-serif text-2xl leading-snug italic">
              «{SITE.tagline}»
            </p>
            <div className="mt-6 h-px bg-parchment/30" />
            <div className="mt-4 text-xs uppercase tracking-[0.2em] text-parchment/60">
              Villalago · Montenero V.
            </div>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 inset-x-0 border-t border-parchment/15 bg-ink/40 backdrop-blur-md py-3 overflow-hidden">
        <div className="marquee-track flex gap-12 whitespace-nowrap text-parchment/70 overline">
          {Array.from({ length: 2 }).flatMap((_, i) =>
            [
              "Majella",
              "Gran Sasso",
              "Monti della Laga",
              "Sirente Velino",
              "Marsicani",
              "Lago di Scanno",
              "Camosci",
              "Aquile",
              "Faggete",
            ].map((w, j) => (
              <span key={`${i}-${j}`} className="flex items-center gap-12">
                {w}
                <span className="text-terracotta">✦</span>
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
