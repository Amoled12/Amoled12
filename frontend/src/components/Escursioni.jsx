import React from "react";
import { ESCURSIONISMO_IMAGE } from "../data/site";
import { Mountain, TreePine, Bird } from "lucide-react";

const TRIPS = [
  {
    icon: Mountain,
    name: "Monte Amaro",
    location: "Majella",
    detail:
      "La cima più alta dopo il Gran Sasso. Camminata d'alta quota tra creste calcaree e l'eremo di Sant'Onofrio.",
    duration: "8h · Difficile",
  },
  {
    icon: TreePine,
    name: "Val di Rose",
    location: "Parco d'Abruzzo",
    detail:
      "Faggete monumentali e il regno del camoscio appenninico. La quintessenza del Parco Nazionale.",
    duration: "6h · Media",
  },
  {
    icon: Bird,
    name: "Corno Grande",
    location: "Gran Sasso",
    detail:
      "Le Dolomiti d'Appennino. Ghiacciaio del Calderone, calcare verticale, panorami sui due mari.",
    duration: "10h · Esperti",
  },
  {
    icon: Mountain,
    name: "Lago di Scanno",
    location: "Marsicani",
    detail:
      "Anello panoramico facile, perfetto per famiglie. Vista a forma di cuore dal punto belvedere.",
    duration: "3h · Facile",
  },
];

export default function Escursioni() {
  return (
    <section
      id="escursioni"
      data-testid="escursioni-section"
      className="relative py-24 md:py-36 bg-forest text-parchment overflow-hidden"
    >
      <div className="absolute inset-0 opacity-25">
        <img
          src={ESCURSIONISMO_IMAGE}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 md:col-span-7">
            <span className="overline text-terracotta">Escursioni guidate</span>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl leading-[0.95]">
              Sentieri scelti per voi,
              <br />
              <span className="italic font-light">passo dopo passo.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 flex items-end">
            <p className="text-parchment/80 leading-relaxed">
              Quattro itinerari simbolo, dalle famiglie agli alpinisti.
              Possiamo personalizzare ogni uscita: chiedeteci.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-parchment/20">
          {TRIPS.map((t, i) => {
            const Icon = t.icon;
            return (
              <div
                key={t.name}
                className="bg-forest p-8 md:p-12 hover:bg-ink transition-colors group"
                data-testid={`escursione-card-${i}`}
              >
                <div className="flex items-start justify-between">
                  <Icon size={36} className="text-terracotta" />
                  <span className="overline text-parchment/60">
                    {t.duration}
                  </span>
                </div>
                <div className="mt-12 overline text-parchment/60">
                  {t.location}
                </div>
                <h3 className="mt-2 font-serif text-3xl md:text-4xl">
                  {t.name}
                </h3>
                <p className="mt-4 text-parchment/80 leading-relaxed max-w-md">
                  {t.detail}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-4">
          <a
            href="/#prenota"
            data-testid="escursione-cta-richiedi"
            className="bg-terracotta text-parchment overline px-7 py-4 hover:bg-parchment hover:text-forest transition-colors"
          >
            Richiedi un'escursione personalizzata
          </a>
        </div>
      </div>
    </section>
  );
}
