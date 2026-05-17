import React from "react";
import { SITE } from "../data/site";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-ink text-parchment pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-5">
            <div className="font-serif text-4xl md:text-5xl leading-tight">
              Case<span className="italic font-light"> Vacanze</span> Abruzzo
            </div>
            <div className="mt-2 overline text-terracotta">
              {SITE.domain}
            </div>
            <p className="mt-6 text-parchment/70 max-w-md leading-relaxed">
              Camminate guidate e ospitalità autentica tra Abruzzo e Molise.
              Villalago e Montenero Valcocchiara — due case in pietra, una sola
              passione: la montagna.
            </p>
          </div>

          <div className="col-span-6 md:col-span-3 md:col-start-7">
            <div className="overline text-parchment/50 mb-5">Esplora</div>
            <ul className="space-y-3 text-parchment/85">
              <li><a href="/#case" className="hover:text-terracotta transition-colors" data-testid="footer-link-case">Le Case</a></li>
              <li><a href="/#stanze" className="hover:text-terracotta transition-colors" data-testid="footer-link-stanze">Stanze</a></li>
              <li><a href="/#escursioni" className="hover:text-terracotta transition-colors" data-testid="footer-link-escursioni">Escursioni</a></li>
              <li><a href="/#blog" className="hover:text-terracotta transition-colors" data-testid="footer-link-blog">Blog</a></li>
              <li><a href="/#prenota" className="hover:text-terracotta transition-colors" data-testid="footer-link-prenota">Prenota</a></li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-3">
            <div className="overline text-parchment/50 mb-5">Contatti</div>
            <ul className="space-y-3 text-parchment/85 text-sm">
              <li>
                <div className="overline text-parchment/50 text-[10px] mb-1">Villalago</div>
                <a href={`mailto:${SITE.emails.villalago}`} className="hover:text-terracotta transition-colors break-all" data-testid="footer-email-villalago">
                  {SITE.emails.villalago}
                </a>
              </li>
              <li>
                <div className="overline text-parchment/50 text-[10px] mb-1">Montenero</div>
                <a href={`mailto:${SITE.emails.montenero}`} className="hover:text-terracotta transition-colors break-all" data-testid="footer-email-montenero">
                  {SITE.emails.montenero}
                </a>
              </li>
              <li className="pt-2">
                <a href={`tel:${SITE.phoneTel}`} className="hover:text-terracotta transition-colors" data-testid="footer-phone">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta transition-colors"
                  data-testid="footer-whatsapp"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-parchment/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-parchment/50">
          <div>© {new Date().getFullYear()} {SITE.domain}</div>
          <div>Abruzzo, Forte e Gentile.</div>
        </div>
      </div>
    </footer>
  );
}
