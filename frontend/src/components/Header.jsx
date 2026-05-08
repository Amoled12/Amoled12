import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SITE } from "../data/site";

const NAV = [
  { label: "Le Case", href: "/#case" },
  { label: "Stanze", href: "/#stanze" },
  { label: "Escursioni", href: "/#escursioni" },
  { label: "Blog", href: "/#blog" },
  { label: "Recensioni", href: "/#recensioni" },
  { label: "Contatti", href: "/#contatti" },
];

function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function Logo() {
  return (
    <Link to="/" data-testid="logo-link" className="flex items-baseline gap-3 group">
      <span className="font-serif text-2xl md:text-[26px] tracking-tight text-forest leading-none">
        Guida<span className="italic font-light"> Escursionismo</span>
      </span>
      <span className="hidden md:inline-block w-px h-5 bg-stone" />
      <span className="hidden md:inline-block overline text-terracotta">
        Case Vacanze Abruzzo
      </span>
    </Link>
  );
}

function DesktopNav() {
  return (
    <nav className="hidden lg:flex items-center gap-9">
      {NAV.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="nav-link text-sm font-medium text-ink/80 hover:text-forest"
          data-testid={`nav-${item.label.toLowerCase().replace(" ", "-")}`}
        >
          {item.label}
        </a>
      ))}
      <a
        href="/#prenota"
        data-testid="header-cta-prenota"
        className="bg-forest text-parchment overline px-6 py-3 hover:bg-ink transition-colors"
      >
        Prenota
      </a>
    </nav>
  );
}

function MobileSheet({ open }) {
  return (
    <div
      className={`lg:hidden overflow-hidden transition-[max-height] duration-500 bg-parchment border-t border-stone ${
        open ? "max-h-[80vh]" : "max-h-0"
      }`}
      data-testid="mobile-menu"
    >
      <div className="px-6 py-8 flex flex-col gap-6">
        {NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="font-serif text-3xl text-forest"
            data-testid={`mobile-nav-${item.label.toLowerCase().replace(" ", "-")}`}
          >
            {item.label}
          </a>
        ))}
        <a
          href="/#prenota"
          className="bg-forest text-parchment overline px-6 py-4 text-center mt-2"
          data-testid="mobile-cta-prenota"
        >
          Prenota soggiorno
        </a>
        <a
          href={`mailto:${SITE.email}`}
          className="text-sm text-ink/70 mt-2"
          data-testid="mobile-email-link"
        >
          {SITE.email}
        </a>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const location = useLocation();

  const toggleMenu = useCallback(() => setOpen((v) => !v), []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-parchment/85 backdrop-blur-xl border-b border-stone/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 flex items-center justify-between h-20">
        <Logo />
        <DesktopNav />
        <button
          onClick={toggleMenu}
          className="lg:hidden p-2 text-ink"
          aria-label="Apri menu"
          data-testid="mobile-menu-toggle"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      <MobileSheet open={open} />
    </header>
  );
}
