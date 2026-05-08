import React from "react";
import { REVIEWS } from "../data/site";
import { Quote, Star } from "lucide-react";

export default function Reviews() {
  return (
    <section
      id="recensioni"
      data-testid="reviews-section"
      className="py-24 md:py-36 bg-sand"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 md:col-span-7">
            <span className="overline text-terracotta">Le voci degli ospiti</span>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl text-forest leading-[0.95]">
              Ci scrivono da
              <br />
              <span className="italic font-light">tutta Europa.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 md:gap-8">
          {REVIEWS.map((r, i) => (
            <article
              key={r.id}
              className={`col-span-12 md:col-span-6 lg:col-span-3 border-t border-stone pt-6 ${
                i % 2 === 0 ? "md:mt-0" : "md:mt-12"
              }`}
              data-testid={`review-${r.id}`}
            >
              <Quote size={28} className="text-terracotta" />
              <p className="mt-4 font-serif text-xl md:text-2xl text-ink/90 leading-snug">
                «{r.text}»
              </p>
              <div className="mt-8 flex items-center gap-2">
                {Array.from({ length: r.rating }).map((_, k) => (
                  <Star
                    key={`${r.id}-star-${k}`}
                    size={14}
                    className="fill-terracotta text-terracotta"
                  />
                ))}
              </div>
              <div className="mt-3">
                <div className="font-serif text-lg text-forest">{r.name}</div>
                <div className="overline text-ink/60 mt-0.5">{r.location}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
