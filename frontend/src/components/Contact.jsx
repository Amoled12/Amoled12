import React, { useState } from "react";
import axios from "axios";
import { Mail, Phone, MapPin, Loader2, Check, AlertTriangle } from "lucide-react";
import { SITE } from "../data/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [errMsg, setErrMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setErrMsg("Nome, email e messaggio sono obbligatori.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await axios.post(`${API}/contacts`, {
        name,
        email,
        subject: subject || null,
        message,
      });
      setStatus("success");
      setName(""); setEmail(""); setSubject(""); setMessage("");
    } catch (err) {
      setStatus("error");
      setErrMsg(
        err?.response?.data?.detail ||
          "Si è verificato un errore. Riprova più tardi."
      );
    }
  };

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
          <div className="col-span-12 md:col-span-5 lg:col-span-4 space-y-10">
            <ContactBlock
              icon={<Mail size={20} />}
              label="Email"
              value={SITE.email}
              href={`mailto:${SITE.email}`}
              testid="contact-info-email"
            />
            <ContactBlock
              icon={<Phone size={20} />}
              label="Telefono"
              value={SITE.phone}
              href={`tel:${SITE.phone}`}
              testid="contact-info-phone"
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

          <form
            onSubmit={onSubmit}
            className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6 space-y-8"
            data-testid="contact-form"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <span className="overline text-ink/60">Nome</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-underline mt-2"
                  required
                  data-testid="contact-name-input"
                />
              </div>
              <div>
                <span className="overline text-ink/60">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-underline mt-2"
                  required
                  data-testid="contact-email-input"
                />
              </div>
            </div>
            <div>
              <span className="overline text-ink/60">Oggetto</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="input-underline mt-2"
                data-testid="contact-subject-input"
              />
            </div>
            <div>
              <span className="overline text-ink/60">Messaggio</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="input-underline mt-2"
                required
                data-testid="contact-message-input"
              />
            </div>

            {status === "error" && (
              <div
                data-testid="contact-error"
                className="flex items-start gap-3 bg-fuoco/10 border border-fuoco/30 p-4 text-fuoco"
              >
                <AlertTriangle size={18} className="mt-0.5" />
                <p className="text-sm">{errMsg}</p>
              </div>
            )}
            {status === "success" && (
              <div
                data-testid="contact-success"
                className="flex items-start gap-3 bg-forest/10 border border-forest/30 p-4 text-forest"
              >
                <Check size={18} className="mt-0.5" />
                <p className="text-sm">Grazie! Ti risponderemo al più presto.</p>
              </div>
            )}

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
        </div>
      </div>
    </section>
  );
}

function ContactBlock({ icon, label, value, href, testid }) {
  const inner = (
    <div className="flex items-start gap-4">
      <span className="w-10 h-10 border border-forest/30 flex items-center justify-center text-forest shrink-0">
        {icon}
      </span>
      <div>
        <div className="overline text-ink/60">{label}</div>
        <div className="mt-1 font-serif text-2xl text-forest break-all">
          {value}
        </div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} data-testid={testid} className="block group">
      {inner}
    </a>
  ) : (
    <div data-testid={testid}>{inner}</div>
  );
}
