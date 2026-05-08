import React, { useState } from "react";
import axios from "axios";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { it } from "date-fns/locale";
import { format } from "date-fns";
import { Check, Loader2, AlertTriangle } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const PROPERTY_OPTIONS = [
  { value: "la-villetta", label: "La Villetta — Villalago" },
  { value: "montenero", label: "Appartamento — Montenero Valcocchiara" },
];

const ROOM_OPTIONS = {
  "la-villetta": [
    { value: "fuoco", label: "Camera Fuoco (matrimoniale)" },
    { value: "acqua", label: "Camera Acqua (matrimoniale)" },
    { value: "aria", label: "Camera Aria (singola)" },
    { value: "tutta", label: "Tutta la villetta" },
  ],
  montenero: [
    { value: "appartamento-intero", label: "Appartamento intero (3 posti letto)" },
  ],
};

export default function BookingForm() {
  const [property, setProperty] = useState("la-villetta");
  const [room, setRoom] = useState("fuoco");
  const [range, setRange] = useState(undefined);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handlePropertyChange = (val) => {
    setProperty(val);
    const first = ROOM_OPTIONS[val][0].value;
    setRoom(first);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!range?.from || !range?.to) {
      setErrorMsg("Seleziona le date di check-in e check-out.");
      setStatus("error");
      return;
    }
    if (!name || !email) {
      setErrorMsg("Nome ed email sono obbligatori.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const payload = {
        property_id: property,
        room_id: room,
        check_in: format(range.from, "yyyy-MM-dd"),
        check_out: format(range.to, "yyyy-MM-dd"),
        guests: Number(guests),
        full_name: name,
        email,
        phone: phone || null,
        message: message || null,
      };
      await axios.post(`${API}/bookings`, payload);
      setStatus("success");
      setName(""); setEmail(""); setPhone(""); setMessage(""); setRange(undefined);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err?.response?.data?.detail ||
          "Si è verificato un errore. Riprova o scrivici via email."
      );
    }
  };

  return (
    <section
      id="prenota"
      data-testid="booking-section"
      className="py-24 md:py-36 bg-parchment"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-6 mb-12">
          <div className="col-span-12 md:col-span-7">
            <span className="overline text-terracotta">Prenota soggiorno</span>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl text-forest leading-[0.95]">
              Verifica disponibilità
              <br />
              <span className="italic font-light">e richiedi le date.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9 flex items-end">
            <p className="text-ink/70 leading-relaxed">
              Ti rispondiamo entro 24 ore con conferma e dettagli per il
              soggiorno. Nessun pagamento richiesto online.
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="grid grid-cols-12 gap-6 md:gap-12"
          data-testid="booking-form"
        >
          {/* Left column - calendar */}
          <div className="col-span-12 lg:col-span-6 border-t border-stone pt-8">
            <span className="overline text-ink/60">01 — Date</span>
            <div className="mt-6 bg-sand p-4 md:p-6">
              <DayPicker
                mode="range"
                selected={range}
                onSelect={setRange}
                locale={it}
                numberOfMonths={1}
                disabled={{ before: new Date() }}
                data-testid="booking-calendar"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="overline text-ink/60">Check-in</div>
                <div className="font-serif text-2xl text-forest mt-1">
                  {range?.from ? format(range.from, "dd MMM yyyy", { locale: it }) : "—"}
                </div>
              </div>
              <div>
                <div className="overline text-ink/60">Check-out</div>
                <div className="font-serif text-2xl text-forest mt-1">
                  {range?.to ? format(range.to, "dd MMM yyyy", { locale: it }) : "—"}
                </div>
              </div>
            </div>
          </div>

          {/* Right column - fields */}
          <div className="col-span-12 lg:col-span-6 border-t border-stone pt-8 space-y-8">
            <div>
              <span className="overline text-ink/60">02 — Struttura</span>
              <div className="mt-4 grid grid-cols-1 gap-2">
                {PROPERTY_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-center justify-between cursor-pointer border-b border-stone py-3 transition-colors ${
                      property === opt.value ? "text-forest" : "text-ink/70 hover:text-forest"
                    }`}
                  >
                    <span className="font-serif text-xl">{opt.label}</span>
                    <input
                      type="radio"
                      name="property"
                      value={opt.value}
                      checked={property === opt.value}
                      onChange={(e) => handlePropertyChange(e.target.value)}
                      className="sr-only"
                      data-testid={`property-radio-${opt.value}`}
                    />
                    <span
                      className={`w-4 h-4 border ${
                        property === opt.value
                          ? "bg-forest border-forest"
                          : "border-stone"
                      }`}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <span className="overline text-ink/60">03 — Sistemazione</span>
              <select
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="input-underline mt-2"
                data-testid="booking-room-select"
              >
                {ROOM_OPTIONS[property].map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <span className="overline text-ink/60">04 — Ospiti</span>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="input-underline mt-2"
                  data-testid="booking-guests-input"
                />
              </div>
              <div>
                <span className="overline text-ink/60">05 — Telefono (opz.)</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+39 …"
                  className="input-underline mt-2"
                  data-testid="booking-phone-input"
                />
              </div>
            </div>

            <div>
              <span className="overline text-ink/60">06 — Nome e cognome</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Mario Rossi"
                className="input-underline mt-2"
                data-testid="booking-name-input"
              />
            </div>

            <div>
              <span className="overline text-ink/60">07 — Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mario@esempio.it"
                className="input-underline mt-2"
                data-testid="booking-email-input"
              />
            </div>

            <div>
              <span className="overline text-ink/60">08 — Note (opz.)</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Esigenze particolari, escursioni richieste…"
                className="input-underline mt-2"
                rows={3}
                data-testid="booking-message-input"
              />
            </div>

            {status === "error" && (
              <div
                data-testid="booking-error"
                className="flex items-start gap-3 bg-fuoco/10 border border-fuoco/30 p-4 text-fuoco"
              >
                <AlertTriangle size={18} className="mt-0.5" />
                <p className="text-sm">{errorMsg}</p>
              </div>
            )}

            {status === "success" && (
              <div
                data-testid="booking-success"
                className="flex items-start gap-3 bg-forest/10 border border-forest/30 p-4 text-forest"
              >
                <Check size={18} className="mt-0.5" />
                <p className="text-sm">
                  Richiesta inviata! Ti risponderemo entro 24 ore via email.
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              data-testid="booking-submit-button"
              className="w-full bg-forest text-parchment overline px-7 py-5 hover:bg-ink transition-colors flex items-center justify-center gap-3 disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Invio…
                </>
              ) : (
                "Invia richiesta di prenotazione"
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
