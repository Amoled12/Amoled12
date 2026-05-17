import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Users,
  Bed,
  Check,
  Mountain,
  Triangle,
  Compass,
} from "lucide-react";
import { ROOM_IMAGES } from "../data/site";
import { useProperty } from "../hooks/useProperties";

const ROOM_VISUALS = {
  argatone: { icon: Mountain, color: "bg-fuoco", image: ROOM_IMAGES.argatone },
  terratta: { icon: Triangle, color: "bg-acqua", image: ROOM_IMAGES.terratta },
  montagnagrande: { icon: Mountain, color: "bg-stone", image: ROOM_IMAGES.montagnagrande },
};

function PropertyHeroSection({ property }) {
  return (
    <section className="relative h-[60svh] min-h-[420px] w-full overflow-hidden bg-ink">
      <img src={property.image} alt={property.name} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pb-12 text-parchment">
        <Link
          to="/"
          className="overline text-parchment/80 inline-flex items-center gap-2 hover:text-terracotta"
          data-testid="property-back-link"
        >
          <ArrowLeft size={14} /> Indietro
        </Link>
        <div className="mt-4 flex items-center gap-2 overline text-parchment/80">
          <MapPin size={12} /> {property.location}
        </div>
        <h1 className="mt-3 font-serif text-5xl md:text-7xl leading-[0.95]">{property.name}</h1>
      </div>
    </section>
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

function PricingTable({ tiers }) {
  return (
    <div className="mt-10 border-t border-stone pt-6">
      <span className="overline text-ink/60">Tariffe per ospiti</span>
      <div className="mt-4 divide-y divide-stone">
        {tiers.map((t) => (
          <div
            key={t.guests}
            className="flex items-baseline justify-between py-3"
            data-testid={`pricing-tier-${t.guests}`}
          >
            <span className="font-serif text-xl text-ink/80">{t.label}</span>
            <span className="font-serif text-3xl text-forest">
              €{t.price}
              <span className="text-base text-ink/60 font-sans"> / notte</span>
            </span>
          </div>
        ))}
      </div>
      <p className="text-sm text-ink/60 mt-3">Soggiorno minimo 2 notti.</p>
    </div>
  );
}

function SinglePriceBox({ price, maxGuests }) {
  return (
    <div className="mt-10 border-t border-stone pt-6">
      <span className="overline text-ink/60">Tariffa</span>
      <div className="mt-2 font-serif text-4xl md:text-5xl text-forest">
        €{price}
        <span className="text-xl text-ink/60 font-sans"> / notte</span>
      </div>
      <p className="text-sm text-ink/60 mt-1">
        Per l'intero appartamento, fino a {maxGuests} ospiti. Soggiorno minimo 2 notti.
      </p>
    </div>
  );
}

function PropertySidebar({ property }) {
  return (
    <div className="col-span-12 md:col-span-4 md:col-start-9 space-y-6">
      <Quick label="Tipo" value={property.type} />
      <Quick
        label="Ospiti"
        value={`Fino a ${property.max_guests}`}
        icon={<Users size={14} />}
      />
      <Quick
        label="Camere"
        value={property.rooms.length}
        icon={<Bed size={14} />}
      />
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
      {property.email && (
        <div className="border-t border-stone pt-3">
          <div className="overline text-ink/60">Email diretta</div>
          <a
            href={`mailto:${property.email}`}
            className="mt-1 font-serif text-base text-forest hover:text-terracotta break-all block"
            data-testid="property-email-link"
          >
            {property.email}
          </a>
        </div>
      )}
      <Link
        to="/#prenota"
        data-testid="property-cta-prenota"
        className="block bg-forest text-parchment overline px-7 py-4 text-center hover:bg-ink transition-colors"
      >
        Prenota questa casa
      </Link>
    </div>
  );
}

function PropertyDescription({ property }) {
  const paragraphs = (property.description || "").split("\n\n");
  return (
    <section className="py-20 md:py-28 bg-parchment">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid grid-cols-12 gap-10">
        <div className="col-span-12 md:col-span-7">
          <span className="overline text-terracotta">La casa</span>
          <p className="mt-6 font-serif text-2xl md:text-3xl text-ink/90 leading-snug">
            {property.short_description}
          </p>
          <div className="mt-6 space-y-5 text-ink/70 leading-relaxed">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>

          {property.how_to_arrive && (
            <div className="mt-10 border-t border-stone pt-6">
              <span className="overline text-terracotta flex items-center gap-2">
                <Compass size={14} /> Come arrivare
              </span>
              <p className="mt-3 text-ink/80 leading-relaxed">
                {property.how_to_arrive}
              </p>
            </div>
          )}

          {property.pricing_tiers && property.pricing_tiers.length > 0 ? (
            <PricingTable tiers={property.pricing_tiers} />
          ) : (
            property.price_per_night && (
              <SinglePriceBox
                price={property.price_per_night}
                maxGuests={property.max_guests}
              />
            )
          )}
        </div>
        <PropertySidebar property={property} />
      </div>
    </section>
  );
}

function PropertyGallery({ gallery, propertyName }) {
  if (!gallery || gallery.length === 0) return null;
  return (
    <section className="py-20 md:py-28 bg-parchment border-t border-stone">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-6 mb-12">
          <div className="col-span-12 md:col-span-7">
            <span className="overline text-terracotta">Galleria</span>
            <h2 className="mt-6 font-serif text-4xl md:text-5xl text-forest">
              Uno sguardo
              <br />
              <em className="font-light">dentro casa.</em>
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-3 md:gap-5">
          {gallery.map((src, i) => {
            const layouts = [
              "col-span-12 md:col-span-7 aspect-[16/10]",
              "col-span-12 md:col-span-5 aspect-[4/5]",
              "col-span-6 md:col-span-4 aspect-square",
              "col-span-6 md:col-span-4 aspect-square",
              "col-span-12 md:col-span-4 aspect-square",
            ];
            const layout = layouts[i] || "col-span-12 md:col-span-4 aspect-square";
            return (
              <div
                key={src}
                className={`img-zoom overflow-hidden ${layout}`}
                data-testid={`gallery-img-${i}`}
              >
                <img
                  src={src}
                  alt={`${propertyName} foto ${i + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function RoomTile({ room, fallbackImage }) {
  const visual = ROOM_VISUALS[room.id] || {
    icon: Bed,
    color: "bg-forest",
    image: room.image || fallbackImage,
  };
  const Icon = visual.icon;
  const img = room.image || visual.image;
  return (
    <div className="bg-parchment p-6 md:p-8 flex flex-col" data-testid={`detail-room-${room.id}`}>
      <div className="aspect-[4/3] overflow-hidden">
        <img src={img} alt={`Camera ${room.name}`} className="w-full h-full object-cover" />
      </div>
      <div className="mt-5 flex items-center gap-3">
        <span className={`w-9 h-9 ${visual.color} text-parchment flex items-center justify-center`}>
          <Icon size={16} />
        </span>
        <span className="overline text-ink/60">{room.type}</span>
      </div>
      <h3 className="mt-3 font-serif text-3xl text-forest">{room.name}</h3>
      {room.mountain_meta && (
        <div className="mt-1 overline text-terracotta">{room.mountain_meta}</div>
      )}
      <p className="mt-3 text-ink/70 text-sm leading-relaxed flex-1">{room.description}</p>
      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="text-ink/60">
          {room.beds} {room.beds === 1 ? "letto" : "letti"}
        </span>
        <span className="font-serif text-xl text-forest">
          {room.price_per_night ? `€${room.price_per_night}` : "Su richiesta"}
        </span>
      </div>
    </div>
  );
}

function PropertyRoomsList({ property }) {
  if (property.rooms.length <= 1) return null;
  return (
    <section className="py-20 md:py-28 bg-sand">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-6 mb-12">
          <div className="col-span-12 md:col-span-7">
            <span className="overline text-terracotta">Le camere</span>
            <h2 className="mt-6 font-serif text-4xl md:text-5xl text-forest">
              Tre stanze, <em className="font-light">tre montagne.</em>
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-stone">
          {property.rooms.map((r) => (
            <RoomTile key={r.id} room={r} fallbackImage={property.image} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PropertyPage() {
  const { id } = useParams();
  const { property, loading } = useProperty(id);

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
        <Link to="/" className="mt-6 inline-block overline text-terracotta">
          ← Torna alla home
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-24" data-testid={`property-page-${property.id}`}>
      <PropertyHeroSection property={property} />
      <PropertyDescription property={property} />
      <PropertyRoomsList property={property} />
      <PropertyGallery gallery={property.gallery} propertyName={property.name} />
    </article>
  );
}
