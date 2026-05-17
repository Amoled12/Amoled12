import React from "react";
import { ESCURSIONISMO_IMAGE } from "../data/site";
import {
  Mountain,
  TreePine,
  Bird,
  Award,
  Compass,
  Wind,
} from "lucide-react";

const TRIPS = [
  {
    icon: Mountain,
    name: "Monte Amaro",
    location: "Maiella",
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

const WILDLIFE = [
  { icon: Mountain, label: "Camoscio Appenninico" },
  { icon: TreePine, label: "Capriolo" },
  { icon: Bird, label: "Aquila Reale" },
];

function EscursioniIntro() {
  return (
    <div className="grid grid-cols-12 gap-6 md:gap-12 mb-20 md:mb-28">
      <div className="col-span-12 md:col-span-7">
        <span className="overline text-terracotta flex items-center gap-2">
          <Award size={14} /> Servizio su richiesta
        </span>
        <h2 className="mt-6 font-serif text-4xl md:text-6xl leading-[0.95]">
          Sentieri scelti per voi,
          <br />
          <span className="italic font-light">passo dopo passo.</span>
        </h2>
      </div>
      <div className="col-span-12 md:col-span-5 flex items-end">
        <p className="text-parchment/85 leading-relaxed">
          Escursioni guidate da un <strong>Accompagnatore di Media Montagna —
          Maestro di Escursionismo</strong> iscritto al Collegio delle Guide
          Alpine della Regione Abruzzo, che saprà farvi scoprire le meraviglie
          degli ambienti naturali dei Parchi abruzzesi.
        </p>
      </div>
    </div>
  );
}

function EscursioniNarrative() {
  return (
    <div className="grid grid-cols-12 gap-6 md:gap-12 mb-24 md:mb-32">
      <div className="col-span-12 md:col-span-5 lg:col-span-4">
        <div className="aspect-[3/4] overflow-hidden img-zoom">
          <img
            src={ESCURSIONISMO_IMAGE}
            alt="Sentiero in alta quota in Abruzzo"
            className="w-full h-full object-cover"
          />
        </div>
        <p className="mt-4 overline text-parchment/60">
          In cammino sui Marsicani
        </p>
      </div>
      <div className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6 flex flex-col justify-center">
        <p className="font-serif text-2xl md:text-3xl text-parchment leading-snug">
          I tre Parchi Nazionali d'Abruzzo vi aspettano: la natura prorompente
          della <em className="text-terracotta not-italic">Maiella</em>, del
          <em className="text-terracotta not-italic"> Gran Sasso</em> e della
          catena dei <em className="text-terracotta not-italic">Marsicani</em>,
          lo storico Parco Nazionale d'Abruzzo, Lazio e Molise.
        </p>
        <p className="mt-6 text-parchment/80 leading-relaxed max-w-2xl">
          Andare per sentieri di montagna con una Guida Escursionismo rimane un
          modo unico per godere degli ambienti che questa regione offre.
          Guidati da chi riesce a farvi immergere totalmente in questi luoghi,
          illustrandovi gli aspetti faunistici, vegetazionali e
          geo-morfologici, l'esperienza arricchisce chi la vive. Si possono
          ampliare anche le proprie conoscenze cartografiche e meteorologiche,
          tutti aspetti strettamente connessi all'escursionismo.
        </p>
      </div>
    </div>
  );
}

function EscursioniPullQuote() {
  return (
    <div className="grid grid-cols-12 gap-6 mb-20 md:mb-28">
      <div className="col-span-12 md:col-span-10 md:col-start-2">
        <div className="border-t border-parchment/20 pt-10">
          <Wind className="text-terracotta mb-6" size={32} />
          <p className="font-serif italic text-3xl md:text-4xl lg:text-5xl leading-[1.15] text-parchment">
            «Mettere un passo dopo l'altro consente di apprezzare i paesaggi,
            sentire i profumi, osservare tutto ciò che ci circonda con il giusto
            tempo. Quel tempo che ci permette di assaporare ogni istante vissuto
            nella natura. L'ambiente intorno a noi ci abbraccia, e noi sentiamo
            questo caldo abbraccio, un semplice abbraccio ma al tempo stesso
            vigoroso.»
          </p>
        </div>
      </div>
    </div>
  );
}

function EscursioniWildlife() {
  return (
    <div className="grid grid-cols-12 gap-6 mb-20 md:mb-28">
      <div className="col-span-12 md:col-span-7">
        <span className="overline text-terracotta">Incontri ravvicinati</span>
        <p className="mt-6 font-serif text-2xl md:text-3xl text-parchment leading-snug">
          Un Camoscio Appenninico che ci guarda incuriosito, il salto leggero di
          un Capriolo, un'Aquila Reale che volteggia in alto nel cielo: sono
          esperienze indimenticabili.
        </p>
      </div>
      <div className="col-span-12 md:col-span-4 md:col-start-9 flex items-end">
        <div className="grid grid-cols-1 gap-px bg-parchment/20 w-full border border-parchment/20">
          {WILDLIFE.map((w) => {
            const Icon = w.icon;
            return (
              <div
                key={w.label}
                className="bg-forest p-4 md:p-5 flex items-center gap-4"
                data-testid={`wildlife-${w.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Icon size={20} className="text-terracotta shrink-0" />
                <span className="font-serif text-lg md:text-xl">{w.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function EscursioniTrips() {
  return (
    <>
      <div className="grid grid-cols-12 gap-6 mb-10">
        <div className="col-span-12 md:col-span-7">
          <span className="overline text-terracotta flex items-center gap-2">
            <Compass size={14} /> Itinerari simbolo
          </span>
          <h3 className="mt-4 font-serif text-3xl md:text-5xl leading-[1] text-parchment">
            Quattro classici,
            <br />
            <span className="italic font-light">dalle famiglie agli alpinisti.</span>
          </h3>
        </div>
        <div className="col-span-12 md:col-span-4 md:col-start-9 flex items-end">
          <p className="text-parchment/80 leading-relaxed text-sm">
            Possiamo personalizzare ogni uscita in base al vostro livello e ai
            vostri tempi: chiedeteci.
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
                <span className="overline text-parchment/60">{t.duration}</span>
              </div>
              <div className="mt-12 overline text-parchment/60">{t.location}</div>
              <h3 className="mt-2 font-serif text-3xl md:text-4xl">{t.name}</h3>
              <p className="mt-4 text-parchment/80 leading-relaxed max-w-md">
                {t.detail}
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
}

function EscursioniClosing() {
  return (
    <div className="mt-20 md:mt-28 text-center md:text-left grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-8">
        <p className="font-serif text-3xl md:text-5xl text-parchment leading-[1.1]">
          Vi aspettiamo in questa terra per vivere momenti unici e
          indimenticabili:
          <br />
          <span className="italic">Abruzzo, “Forte e Gentile”.</span>
        </p>
      </div>
      <div className="col-span-12 md:col-span-4 flex md:items-end md:justify-end">
        <a
          href="/#prenota"
          data-testid="escursione-cta-richiedi"
          className="inline-flex items-center gap-3 bg-terracotta text-parchment overline px-7 py-4 hover:bg-parchment hover:text-forest transition-colors"
        >
          Richiedi un'escursione
          <span aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}

export default function Escursioni() {
  return (
    <section
      id="escursioni"
      data-testid="escursioni-section"
      className="relative py-24 md:py-36 bg-forest text-parchment overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <img
          src={ESCURSIONISMO_IMAGE}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <EscursioniIntro />
        <EscursioniNarrative />
        <EscursioniPullQuote />
        <EscursioniWildlife />
        <EscursioniTrips />
        <EscursioniClosing />
      </div>
    </section>
  );
}
