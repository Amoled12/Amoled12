import React from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { it } from "date-fns/locale";
import { format } from "date-fns";
import { Check, Loader2, AlertTriangle } from "lucide-react";
import {
  useBookingForm,
  PROPERTY_OPTIONS,
  ROOM_OPTIONS,
} from "../hooks/useBookingForm";

const TODAY = new Date();
TODAY.setHours(0, 0, 0, 0);
const CALENDAR_DISABLED = { before: TODAY };

function DateLabel({ label, date }) {
  return (
    <div>
      <div className="overline text-ink/60">{label}</div>
      <div className="font-serif text-2xl text-forest mt-1">
        {date ? format(date, "dd MMM yyyy", { locale: it }) : "—"}
      </div>
    </div>
  );
}

function BookingDates({ range, setRange }) {
  return (
    <div className="col-span-12 lg:col-span-6 border-t border-stone pt-8">
      <span className="overline text-ink/60">01 — Date</span>
      <div className="mt-6 bg-sand p-4 md:p-6">
        <DayPicker
          mode="range"
          selected={range}
          onSelect={setRange}
          locale={it}
          numberOfMonths={1}
          disabled={CALENDAR_DISABLED}
          data-testid="booking-calendar"
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <DateLabel label="Check-in" date={range?.from} />
        <DateLabel label="Check-out" date={range?.to} />
      </div>
    </div>
  );
}

function PropertyRadioGroup({ property, setProperty }) {
  return (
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
              onChange={(e) => setProperty(e.target.value)}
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
  );
}

function StatusBanner({ status, errorMsg }) {
  if (status === "error") {
    return (
      <div
        data-testid="booking-error"
        className="flex items-start gap-3 bg-fuoco/10 border border-fuoco/30 p-4 text-fuoco"
      >
        <AlertTriangle size={18} className="mt-0.5" />
        <p className="text-sm">{errorMsg}</p>
      </div>
    );
  }
  if (status === "success") {
    return (
      <div
        data-testid="booking-success"
        className="flex items-start gap-3 bg-forest/10 border border-forest/30 p-4 text-forest"
      >
        <Check size={18} className="mt-0.5" />
        <p className="text-sm">
          Richiesta inviata! Ti risponderemo entro 24 ore via email.
        </p>
      </div>
    );
  }
  return null;
}

function Field({ label, children }) {
  return (
    <div>
      <span className="overline text-ink/60">{label}</span>
      {children}
    </div>
  );
}

function RoomSelect({ property, room, onChange }) {
  return (
    <Field label="03 — Sistemazione">
      <select
        value={room}
        onChange={(e) => onChange(e.target.value)}
        className="input-underline mt-2"
        data-testid="booking-room-select"
      >
        {ROOM_OPTIONS[property].map((r) => (
          <option key={r.value} value={r.value}>
            {r.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

function GuestsPhoneRow({ guests, phone, setters }) {
  return (
    <div className="grid grid-cols-2 gap-6">
      <Field label="04 — Ospiti">
        <input
          type="number"
          min={1}
          max={6}
          value={guests}
          onChange={(e) => setters.setGuests(e.target.value)}
          className="input-underline mt-2"
          data-testid="booking-guests-input"
        />
      </Field>
      <Field label="05 — Telefono (opz.)">
        <input
          type="tel"
          value={phone}
          onChange={(e) => setters.setPhone(e.target.value)}
          placeholder="+39 …"
          className="input-underline mt-2"
          data-testid="booking-phone-input"
        />
      </Field>
    </div>
  );
}

function SubmitButton({ loading }) {
  return (
    <button
      type="submit"
      disabled={loading}
      data-testid="booking-submit-button"
      className="w-full bg-forest text-parchment overline px-7 py-5 hover:bg-ink transition-colors flex items-center justify-center gap-3 disabled:opacity-60"
    >
      {loading ? (
        <>
          <Loader2 size={16} className="animate-spin" /> Invio…
        </>
      ) : (
        "Invia richiesta di prenotazione"
      )}
    </button>
  );
}

function BookingFields({ state, setters }) {
  const { property, room, guests, name, email, phone, message, status, errorMsg } = state;
  return (
    <div className="col-span-12 lg:col-span-6 border-t border-stone pt-8 space-y-8">
      <PropertyRadioGroup property={property} setProperty={setters.setProperty} />
      <RoomSelect property={property} room={room} onChange={setters.setRoom} />
      <GuestsPhoneRow guests={guests} phone={phone} setters={setters} />

      <Field label="06 — Nome e cognome">
        <input
          type="text"
          value={name}
          onChange={(e) => setters.setName(e.target.value)}
          placeholder="Mario Rossi"
          className="input-underline mt-2"
          data-testid="booking-name-input"
        />
      </Field>

      <Field label="07 — Email">
        <input
          type="email"
          value={email}
          onChange={(e) => setters.setEmail(e.target.value)}
          placeholder="mario@esempio.it"
          className="input-underline mt-2"
          data-testid="booking-email-input"
        />
      </Field>

      <Field label="08 — Note (opz.)">
        <textarea
          value={message}
          onChange={(e) => setters.setMessage(e.target.value)}
          placeholder="Esigenze particolari, escursioni richieste…"
          className="input-underline mt-2"
          rows={3}
          data-testid="booking-message-input"
        />
      </Field>

      <StatusBanner status={status} errorMsg={errorMsg} />
      <SubmitButton loading={status === "loading"} />
    </div>
  );
}

function BookingHeading({ minNights, targetEmail }) {
  return (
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
        <div className="text-ink/70 leading-relaxed space-y-2">
          <p>
            Ti rispondiamo entro 24 ore con conferma e dettagli per il
            soggiorno. Nessun pagamento richiesto online.
          </p>
          <p className="text-sm text-ink/60">
            <span className="overline text-terracotta">Note</span> · Soggiorno
            minimo <strong>{minNights} notti</strong>. La richiesta sarà inviata
            a <span className="font-mono text-xs break-all">{targetEmail}</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BookingForm() {
  const { state, setters, submit, minNights } = useBookingForm();

  return (
    <section
      id="prenota"
      data-testid="booking-section"
      className="py-24 md:py-36 bg-parchment"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <BookingHeading minNights={minNights} targetEmail={state.targetEmail} />
        <form
          onSubmit={submit}
          className="grid grid-cols-12 gap-6 md:gap-12"
          data-testid="booking-form"
          noValidate
        >
          <BookingDates range={state.range} setRange={setters.setRange} />
          <BookingFields state={state} setters={setters} />
        </form>
      </div>
    </section>
  );
}
