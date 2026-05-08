import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ArrowUpRight, MapPin, Users, Bed } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Properties() {
  const [props, setProps] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/properties`)
      .then((r) => setProps(r.data))
      .catch(() => {});
  }, []);

  return (
    <section
      id="case"
      data-testid="properties-section"
      className="relative py-24 md:py-36 bg-sand"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-6 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-5">
            <span className="overline text-terracotta">Case Vacanze Abruzzo</span>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl text-forest leading-[0.95]">
              Due dimore,
              <br />
              <span className="italic font-light">due paesaggi.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7 flex items-end">
            <p className="text-lg text-ink/80 leading-relaxed font-sans max-w-xl">
              Tra Abruzzo e Molise, due case in pietra che abbiamo scelto e
              curato con le nostre mani. Camere a tema, lenzuola di lino,
              vista che cambia ad ogni ora del giorno.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 md:gap-10">
          {props.map((p, i) => (
            <PropertyCard key={p.id} property={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PropertyCard({ property, index }) {
  const isFirst = index === 0;
  return (
    <article
      className={`col-span-12 ${
        isFirst ? "md:col-span-7" : "md:col-span-5 md:mt-24"
      }`}
      data-testid={`property-card-${property.id}`}
    >
      <Link to={`/case/${property.id}`} className="block group">
        <div className="img-zoom aspect-[4/5] overflow-hidden bg-stone">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 overline text-ink/60">
              <MapPin size={12} />
              {property.location}
            </div>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl text-forest">
              {property.name}
            </h3>
            <p className="mt-3 text-ink/70 max-w-md leading-relaxed">
              {property.short_description}
            </p>
            <div className="mt-5 flex items-center gap-5 text-xs text-ink/60">
              <span className="flex items-center gap-1.5">
                <Users size={14} /> Fino a {property.max_guests} ospiti
              </span>
              <span className="flex items-center gap-1.5">
                <Bed size={14} /> {property.rooms.length}{" "}
                {property.rooms.length === 1 ? "stanza" : "stanze"}
              </span>
            </div>
          </div>
          <div className="shrink-0 mt-2 w-14 h-14 rounded-full border border-forest/30 flex items-center justify-center group-hover:bg-forest group-hover:text-parchment transition-colors">
            <ArrowUpRight size={22} />
          </div>
        </div>
      </Link>
    </article>
  );
}
