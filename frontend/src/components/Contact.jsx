import React from "react";
import { Mail, Phone, MapPin, Loader2, Check, AlertTriangle, MessageCircle } from "lucide-react";
import { SITE } from "../data/site";
import { useContactForm } from "../hooks/useContactForm";

function ContactBlock({ icon, label, value, href, testid, target }) {
  const inner = (
    <div className="flex items-start gap-4">
      <span className="w-10 h-10 border border-forest/30 flex items-center justify-center text-forest shrink-0">
        {icon}
      </span>
      <div>
        <div className="overline text-ink/60">{label}</div>
        <div className="mt-1 font-serif text-xl md:text-2xl text-forest break-all">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      data-testid={testid}
      className="block group"
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
    >
      {inner}
    </a>
  ) : (
    <div data-testid={testid}>{inner}</div>
  );
}

function ContactInfoColumn() {
  return (
    <div className="col-span-12 md:col-span-5 lg:col-span-4 space-y-8">
      <div>
        <span className="overline text-ink/60">Email per prenotazioni</span>
        <div className="mt-4 space-y-5">
          <ContactBlock
            icon={<Mail size={20} />}
            label="Villalago — La Villetta"
            value={SITE.emails.villalago}
            href={`mailto:${SITE.emails.villalago}`}
            testid="contact-info-email-villalago"
          />
          <ContactBlock
            icon={<Mail size={20} />}
            label="Montenero V. — Appartamento"
            value={SITE.emails.montenero}
            href={`mailto:${SITE.emails.montenero}`}
            testid="contact-info-email-montenero"
          />
        </div>
      </div>

      <ContactBlock
        icon={<Phone size={20} />}
        label="Telefono"
        value={SITE.phone}
        href={`tel:${SITE.phoneTel}`}
        testid="contact-info-phone"
      />
      <ContactBlock
        icon={<MessageCircle size={20} />}
        label="WhatsApp"
        value={SITE.whatsappDisplay}
        href={`https://wa.me/${SITE.whatsapp}`}
        testid="contact-info-whatsapp"
        target="_blank"
      />
      <ContactBlock
        icon={<MapPin size={20} />}
        label="Le nostre case"
        value={
          <>
            Villalago (AQ)
            <br />
            Montenero Valcocchiara (IS)
          </>
        }
        testid="contact-info-location"
      />

      <div className="border-t border-stone pt-6">
        <span className="overline text-ink/60">Mappa</span>
        <div className="mt-4 aspect-[4/3] overflow-hidden bg-stone">
          <iframe
            title="Mappa Villalago"
            src="https://www.openstreetmap.org/export/embed.html?bbox=13.825%2C41.910%2C13.880%2C41.945&layer=mapnik&marker=41.927%2C13.844"
            style={{ width: "100%", height: "100%", border: 0 }}
            loading="lazy"
            data-testid="map-iframe"
          />
        </div>
        <a
          href="https://www.openstreetmap.org/?mlat=41.927&mlon=13.844#map=13/41.927/13.844"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block overline text-forest hover:text-terracotta transition-colors"
          data-testid="map-larger-link"
        >
          Apri mappa più grande →
        </a>
      </div>
    </div>
  );
}

function ContactStatusBanner({ status, errMsg }) {
  if (status === "error") {
    return (
      <div
        data-testid="contact-error"
        className="flex items-start gap-3 bg-fuoco/10 border border-fuoco/30 p-4 text-fuoco"
      >
        <AlertTriangle size={18} className="mt-0.5" />
        <p className="text-sm">{errMsg}</p>
      </div>
    );
  }
  if (status === "success") {
    return (
      <div
        data-testid="contact-success"
        className="flex items-start gap-3 bg-forest/10 border border-forest/30 p-4 text-forest"
      >
        <Check size={18} className="mt-0.5" />
        <p className="text-sm">Grazie! Ti risponderemo al più presto.</p>
      </div>
    );
  }
  return null;
}

function ContactFormColumn({ state, setters, submit }) {
  const { name, email, subject, message, status, errorMsg } = state;
  return (
    <form
      onSubmit={submit}
      className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6 space-y-8"
      data-testid="contact-form"
      noValidate
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <span className="overline text-ink/60">Nome</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setters.setName(e.target.value)}
            className="input-underline mt-2"
            data-testid="contact-name-input"
          />
        </div>
        <div>
          <span className="overline text-ink/60">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setters.setEmail(e.target.value)}
            className="input-underline mt-2"
            data-testid="contact-email-input"
          />
        </div>
      </div>
      <div>
        <span className="overline text-ink/60">Oggetto</span>
        <input
          type="text"
          value={subject}
          onChange={(e) => setters.setSubject(e.target.value)}
          className="input-underline mt-2"
          data-testid="contact-subject-input"
        />
      </div>
      <div>
        <span className="overline text-ink/60">Messaggio</span>
        <textarea
          value={message}
          onChange={(e) => setters.setMessage(e.target.value)}
          rows={5}
          className="input-underline mt-2"
          data-testid="contact-message-input"
        />
      </div>

      <ContactStatusBanner status={status} errMsg={errorMsg} />

      <button
        type="submit"
        disabled={status === "loading"}
        className="bg-forest text-parchment overline px-8 py-5 hover:bg-ink transition-colors inline-flex items-center gap-3 disabled:opacity-60"
        data-testid="contact-submit-button"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Invio…
          </>
        ) : (
          "Invia messaggio"
        )}
      </button>
    </form>
  );
}

export default function Contact() {
  const { state, setters, submit } = useContactForm();

  return (
    <section
      id="contatti"
      data-testid="contact-section"
      className="py-24 md:py-36 bg-sand"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 md:col-span-7">
            <span className="overline text-terracotta">Scrivici</span>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl text-forest leading-[0.95]">
              Restiamo
              <br />
              <span className="italic font-light">in contatto.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-10 md:gap-16">
          <ContactInfoColumn />
          <ContactFormColumn state={state} setters={setters} submit={submit} />
        </div>
      </div>
    </section>
  );
}
