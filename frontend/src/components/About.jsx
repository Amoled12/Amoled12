import React from "react";
import { ESCURSIONISMO_IMAGE } from "../data/site";

const STATS = [
  { number: "15+", label: "Anni di esperienza" },
  { number: "2", label: "Case in pietra" },
  { number: "3", label: "Camere a tema" },
  { number: "3", label: "Parchi Nazionali" },
  { number: "1.200+", label: "Ospiti accolti" },
  { number: "∞", label: "Sentieri da fare" },
];

function Stat({ number, label }) {
  return (
    <div className="border-t border-stone pt-4">
      <div className="font-serif text-4xl md:text-5xl text-forest">{number}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.18em] text-ink/60">{label}</div>
    </div>
  );
}

function AboutHeadingAndImage() {
  return (
    <div className="col-span-12 md:col-span-5 lg:col-span-4">
      <span className="overline text-terracotta">Chi siamo</span>
      <h2 className="mt-6 font-serif text-4xl md:text-5xl text-forest leading-[1.05]">
        Guide alpine
        <br />
        <span className="italic font-light">e custodi di case.</span>
      </h2>
      <div className="mt-10 hidden md:block">
        <div className="img-zoom aspect-[3/4] overflow-hidden">
          <img
            src={ESCURSIONISMO_IMAGE}
            alt="Escursionisti su sentiero appenninico"
            className="w-full h-full object-cover"
          />
        </div>
        <p className="mt-4 overline text-ink/60">
          Sentieri della Maiella — quota 2.500 m
        </p>
      </div>
    </div>
  );
}

function AboutBody() {
  return (
    <div className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6 flex flex-col justify-center">
      <p className="font-serif text-2xl md:text-3xl text-ink/90 leading-snug">
        Siamo Accompagnatori di Media Montagna iscritti al Collegio delle
        Guide Alpine d'Abruzzo. Da oltre quindici anni portiamo i visitatori
        a scoprire la <em className="text-terracotta not-italic">Maiella</em>,
        il <em className="text-terracotta not-italic">Gran Sasso</em>, i
        <em className="text-terracotta not-italic"> Monti della Laga</em> e
        i Marsicani del Parco Nazionale d'Abruzzo, Lazio e Molise.
      </p>
      <p className="mt-8 text-base md:text-lg text-ink/70 leading-relaxed max-w-2xl">
        Quando la luce cala, vi ospitiamo nelle nostre due case in pietra:
        La Villetta a <strong>Villalago</strong>, sopra il lago di Scanno,
        e l'appartamento di <strong>Montenero Valcocchiara</strong>, in
        Molise, ai piedi delle Mainarde. Cucina, camino, biancheria pulita,
        silenzio. Niente di più, niente di meno.
      </p>
      <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8 max-w-2xl">
        {STATS.map((s) => (
          <Stat key={s.label} number={s.number} label={s.label} />
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="chi-siamo"
      data-testid="about-section"
      className="py-24 md:py-36 bg-parchment"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid grid-cols-12 gap-8 md:gap-12">
        <AboutHeadingAndImage />
        <AboutBody />
      </div>
    </section>
  );
}
