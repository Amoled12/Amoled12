import React from "react";
import { ROOM_IMAGES } from "../data/site";
import { Mountain, Triangle } from "lucide-react";

const ROOMS = [
  {
    id: "argatone",
    name: "Argatone",
    meta: "Monte Argatone — 2.149 m",
    type: "Camera doppia matrimoniale",
    price: 90,
    icon: Mountain,
    bg: "bg-[#A03C28]",
    image: ROOM_IMAGES.argatone,
    quote:
      "Letto matrimoniale in ottone, copriletto rosso a motivi tradizionali, mobili d'epoca: l'eleganza calda di un'altra montagna.",
    detail:
      "Camera doppia matrimoniale, luce ambrata, atmosfera intima. Dedicata al Monte Argatone, una delle vette più imponenti dei Marsicani.",
  },
  {
    id: "terratta",
    name: "Terratta",
    meta: "Monte Terratta — 2.208 m",
    type: "Camera doppia matrimoniale",
    price: 80,
    icon: Triangle,
    bg: "bg-[#3B6E7D]",
    image: ROOM_IMAGES.terratta,
    quote:
      "Tendaggi color oro, ferro battuto, balconcino sul verde. Una camera che respira con la valle.",
    detail:
      "Camera doppia matrimoniale, tranquilla e luminosa. Prende il nome dal Monte Terratta, vetta che domina il Lago di Scanno.",
  },
  {
    id: "montagnagrande",
    name: "Montagna Grande",
    meta: "Montagna Grande di Villalago — 1.773 m",
    type: "Letto singolo + divano letto matrimoniale · fino a 3 ospiti",
    price: 60,
    icon: Mountain,
    bg: "bg-stone",
    image: ROOM_IMAGES.montagnagrande,
    quote:
      "La porta-finestra si apre sul giardino e sul verde. Mattino chiaro, sera silenziosa.",
    detail:
      "Camera luminosa con letto singolo e divano letto matrimoniale: ideale per coppie, piccoli gruppi o viaggiatori solitari. Su valutazione, il letto singolo può essere spostato in una camera doppia.",
  },
];

export default function Rooms() {
  return (
    <section
      id="stanze"
      data-testid="rooms-section"
      className="py-24 md:py-36 bg-parchment"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 md:col-span-6">
            <span className="overline text-terracotta">Le tre stanze · La Villetta</span>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl text-forest leading-[0.95]">
              Argatone. Terratta.
              <br />
              <span className="italic font-light">Montagna Grande.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 flex items-end">
            <p className="text-lg text-ink/80 leading-relaxed">
              Tre camere a Villalago, ognuna intitolata a una montagna del
              territorio. Due doppie matrimoniali e una camera con letto singolo
              e divano letto matrimoniale, con uso comune di cucina e soggiorno
              con camino.
            </p>
          </div>
        </div>

        <div className="space-y-24 md:space-y-32">
          {ROOMS.map((room, i) => (
            <RoomBlock key={room.id} room={room} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RoomBlock({ room, index }) {
  const reverse = index % 2 === 1;
  const Icon = room.icon;
  return (
    <div
      className="grid grid-cols-12 gap-6 md:gap-12 items-center"
      data-testid={`room-block-${room.id}`}
    >
      <div
        className={`col-span-12 md:col-span-7 ${
          reverse ? "md:order-2 md:col-start-6" : ""
        }`}
      >
        <div className="img-zoom aspect-[4/3] overflow-hidden">
          <img
            src={room.image}
            alt={`Camera ${room.name}`}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className={`col-span-12 md:col-span-5 ${reverse ? "md:order-1" : ""}`}>
        <div className="flex items-center gap-4">
          <span
            className={`w-12 h-12 ${room.bg} text-parchment flex items-center justify-center`}
          >
            <Icon size={20} />
          </span>
          <span className="overline text-ink/60">N. 0{index + 1} · {room.type}</span>
        </div>
        <h3 className="mt-6 font-serif text-5xl md:text-6xl text-forest tracking-tight">
          {room.name}
        </h3>
        <div className="mt-2 overline text-terracotta">{room.meta}</div>
        <p className="mt-6 font-serif italic text-2xl text-ink/80 leading-snug">
          «{room.quote}»
        </p>
        <p className="mt-6 text-ink/70 leading-relaxed">{room.detail}</p>
        <div className="mt-6 flex items-center justify-between border-t border-stone pt-4">
          <div>
            <div className="overline text-ink/60">Tariffa</div>
            <div className="font-serif text-3xl text-forest">
              €{room.price}
              <span className="text-base text-ink/60 font-sans"> / notte</span>
            </div>
          </div>
          <a
            href="/#prenota"
            data-testid={`room-cta-${room.id}`}
            className="overline text-forest hover:text-terracotta transition-colors inline-flex items-center gap-2"
          >
            Prenota <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
