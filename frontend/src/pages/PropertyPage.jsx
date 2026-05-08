import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, MapPin, Users, Bed, Check, Flame, Droplet, Wind } from "lucide-react";
import { ROOM_IMAGES } from "../data/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ROOM_VISUALS = {
  fuoco: { icon: Flame, color: "bg-fuoco", image: ROOM_IMAGES.fuoco },
  acqua: { icon: Droplet, color: "bg-acqua", image: ROOM_IMAGES.acqua },
  aria: { icon: Wind, color: "bg-stone", image: ROOM_IMAGES.aria },
};

export default function PropertyPage() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API}/properties/${id}`)
      .then((r) => setProperty(r.data))
      .catch(() => setProperty(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="pt-32 pb-32 text-center text-ink/60" data-testid="property-loading">
        Caricamento…
      </div>
    );
  }
  if (!property) {
    return (
      <div className="pt-32 pb-32 text-center" data-testid="property-not-found">
        <p className="font-serif text-3xl text-forest">Struttura non trovata</p>
        <Link to="/" className="mt-6 inline-block overline text-terracotta">← Torna alla home</Link>
      </div>
    );
  }

  return (
    <article className="pt-24" data-testid={`property-page-${property.id}`}>
      {/* Hero */}
      <section className="relative h-[60svh] min-h-[420px] w-full overflow-hidden bg-ink">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pb-12 text-parchment">
          <Link to="/" className="overline text-parchment/80 inline-flex items-center gap-2 hover:text-terracotta" data-testid="property-back-link">
            <ArrowLeft size={14} /> Indietro
          </Link>
          <div className="mt-4 flex items-center gap-2 overline text-parchment/80">
            <MapPin size={12} /> {property.location}
          </div>
          <h1 className="mt-3 font-serif text-5xl md:text-7xl leading-[0.95]">
            {property.name}
          </h1>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 md:py-28 bg-parchment">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-7">
            <span className="overline text-terracotta">La casa</span>
            <p className="mt-6 font-serif text-2xl md:text-3xl text-ink/90 leading-snug">
              {property.short_description}
            </p>
            <p className="mt-6 text-ink/70 leading-relaxed">
              {property.description}
            </p>

            {property.price_per_night && (
              <div className="mt-10 border-t border-stone pt-6">
                <span className="overline text-ink/60">Tariffa</span>
                <div className="mt-2 font-serif text-4xl md:text-5xl text-forest">
                  €{property.price_per_night}
                  <span className="text-xl text-ink/60 font-sans"> / notte</span>
                </div>
                <p className="text-sm text-ink/60 mt-1">Per l'intero appartamento, fino a {property.max_guests} ospiti.</p>
              </div>
            )}
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 space-y-6">
            <Quick label="Tipo" value={property.type} />
            <Quick label="Ospiti" value={`Fino a ${property.max_guests}`} icon={<Users size={14} />} />
            <Quick label="Camere" value={property.rooms.length} icon={<Bed size={14} />} />
            <div>
              <span className="overline text-ink/60">Servizi</span>
              <ul className="mt-3 space-y-2 text-ink/80">
                {property.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm">
                    <Check size={14} className="text-forest" /> {a}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to="/#prenota"
              data-testid="property-cta-prenota"
              className="block bg-forest text-parchment overline px-7 py-4 text-center hover:bg-ink transition-colors"
            >
              Prenota questa casa
            </Link>
          </div>
        </div>
      </section>

      {/* Rooms */}
      {property.rooms.length > 1 && (
        <section className="py-20 md:py-28 bg-sand">
          <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid grid-cols-12 gap-6 mb-12">
              <div className="col-span-12 md:col-span-7">
                <span className="overline text-terracotta">Le camere</span>
                <h2 className="mt-6 font-serif text-4xl md:text-5xl text-forest">
                  Tre stanze, <em className="font-light">tre elementi.</em>
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-stone">
              {property.rooms.map((r) => {
                const visual = ROOM_VISUALS[r.id] || {
                  icon: Bed,
                  color: "bg-forest",
                  image: property.image,
                };
                const Icon = visual.icon;
                return (
                  <div
                    key={r.id}
                    className="bg-parchment p-6 md:p-8 flex flex-col"
                    data-testid={`detail-room-${r.id}`}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={visual.image}
                        alt={`Camera ${r.name}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      <span className={`w-9 h-9 ${visual.color} text-parchment flex items-center justify-center`}>
                        <Icon size={16} />
                      </span>
                      <span className="overline text-ink/60">{r.type}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl text-forest">
                      {r.name}
                    </h3>
                    <p className="mt-2 text-ink/70 text-sm leading-relaxed flex-1">
                      {r.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span className="text-ink/60">{r.beds} {r.beds === 1 ? "letto" : "letti"}</span>
                      <span className="font-serif text-xl text-forest">
                        {r.price_per_night ? `€${r.price_per_night}` : "Su richiesta"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

function Quick({ label, value, icon }) {
  return (
    <div className="border-t border-stone pt-3">
      <div className="overline text-ink/60 flex items-center gap-2">
        {icon} {label}
      </div>
      <div className="mt-1 font-serif text-2xl text-forest">{value}</div>
    </div>
  );
}
