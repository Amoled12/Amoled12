import React from "react";
import { ROOM_IMAGES } from "../data/site";
import { Flame, Droplet, Wind } from "lucide-react";

const ROOMS = [
  {
    id: "fuoco",
    name: "Fuoco",
    type: "Matrimoniale",
    icon: Flame,
    color: "text-fuoco",
    bg: "bg-[#A03C28]",
    image: ROOM_IMAGES.fuoco,
    quote:
      "Tonalità calde di terracotta, lino color ruggine, una luce che sembra sempre tramonto.",
    detail:
      "La camera Fuoco è la più intima della Villetta. Letto matrimoniale, vista sul borgo di Villalago, riscaldamento autonomo.",
  },
  {
    id: "acqua",
    name: "Acqua",
    type: "Matrimoniale",
    icon: Droplet,
    color: "text-acqua",
    bg: "bg-[#3B6E7D]",
    image: ROOM_IMAGES.acqua,
    quote:
      "Salvia profonda e azzurro lago. Il colore del Lago di Scanno entra in stanza dalla finestra.",
    detail:
      "La camera Acqua respira pace. Letto matrimoniale, finestra sul cortile interno, il rumore del torrente in lontananza.",
  },
  {
    id: "aria",
    name: "Aria",
    type: "Singola",
    icon: Wind,
    color: "text-ink",
    bg: "bg-stone",
    image: ROOM_IMAGES.aria,
    quote:
      "Bianchi caldi, cotone, dettagli in legno chiaro. La camera che si riempie di luce per prima al mattino.",
    detail:
      "La camera Aria è perfetta per chi viaggia da solo o per il terzo letto della famiglia. Letto singolo, scrittoio.",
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
            <span className="overline text-terracotta">Le tre stanze</span>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl text-forest leading-[0.95]">
              Fuoco. Acqua.
              <br />
              <span className="italic font-light">Aria.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 flex items-end">
            <p className="text-lg text-ink/80 leading-relaxed">
              A La Villetta, ogni camera è dedicata a un elemento naturale: tre
              identità, tre palette, tre modi di abitare la montagna.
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
        <p className="mt-6 font-serif italic text-2xl text-ink/80 leading-snug">
          «{room.quote}»
        </p>
        <p className="mt-6 text-ink/70 leading-relaxed">{room.detail}</p>
        <a
          href="/#prenota"
          data-testid={`room-cta-${room.id}`}
          className="mt-8 inline-flex items-center gap-2 overline text-forest hover:text-terracotta transition-colors"
        >
          Prenota la camera {room.name}
          <span aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}
