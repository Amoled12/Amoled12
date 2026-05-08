import React from "react";
import { BLOG_POSTS } from "../data/site";
import { ArrowUpRight } from "lucide-react";

export default function Blog() {
  return (
    <section
      id="blog"
      data-testid="blog-section"
      className="py-24 md:py-36 bg-parchment"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 md:col-span-7">
            <span className="overline text-terracotta">Diario delle escursioni</span>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl text-forest leading-[0.95]">
              Storie dai sentieri,
              <br />
              <span className="italic font-light">raccolte negli anni.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 md:gap-10">
          {BLOG_POSTS.map((post, i) => (
            <article
              key={post.id}
              className={`col-span-12 md:col-span-6 ${
                i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : "lg:col-span-4"
              } group`}
              data-testid={`blog-post-${post.id}`}
            >
              <a href="#blog" className="block">
                <div className="img-zoom aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="overline text-ink/60">{post.date}</span>
                  <ArrowUpRight
                    size={18}
                    className="text-forest opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <h3 className="mt-3 font-serif text-2xl md:text-3xl text-forest leading-snug">
                  {post.title}
                </h3>
                <p className="mt-3 text-ink/70 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
