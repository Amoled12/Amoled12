import { useState, useCallback, useRef } from "react";
import axios from "axios";
import { format, differenceInCalendarDays } from "date-fns";
import { SITE } from "../data/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const MIN_NIGHTS = SITE.minNights;

export const PROPERTY_OPTIONS = [
  {
    value: "la-villetta",
    label: "La Villetta — Villalago",
    email: SITE.emails.villalago,
  },
  {
    value: "montenero",
    label: "Appartamento — Montenero Valcocchiara",
    email: SITE.emails.montenero,
  },
];

export const ROOM_OPTIONS = {
  "la-villetta": [
    { value: "argatone", label: "Argatone — doppia matrimoniale (€90)" },
    { value: "terratta", label: "Terratta — doppia matrimoniale (€80)" },
    { value: "montagnagrande", label: "Montagna Grande — singolo + divano letto matr. (€60)" },
  ],
  montenero: [
    { value: "appartamento-intero", label: "Appartamento intero (€120 / €150 / €180 in base agli ospiti)" },
  ],
};

const INITIAL_FORM = {
  property: "la-villetta",
  room: "argatone",
  guests: 2,
  name: "",
  email: "",
  phone: "",
  message: "",
};

function validateBooking({ range, name, email }) {
  if (!range?.from || !range?.to) {
    return "Seleziona le date di check-in e check-out.";
  }
  const nights = differenceInCalendarDays(range.to, range.from);
  if (nights < MIN_NIGHTS) {
    return `Il soggiorno minimo è di ${MIN_NIGHTS} notti.`;
  }
  if (!name || !email) {
    return "Nome ed email sono obbligatori.";
  }
  return null;
}

function buildPayload(form, range) {
  return {
    property_id: form.property,
    room_id: form.room,
    check_in: format(range.from, "yyyy-MM-dd"),
    check_out: format(range.to, "yyyy-MM-dd"),
    guests: Number(form.guests),
    full_name: form.name,
    email: form.email,
    phone: form.phone || null,
    message: form.message || null,
  };
}

function extractErrorMessage(err) {
  return (
    err?.response?.data?.detail ||
    "Si è verificato un errore. Riprova o scrivici via email."
  );
}

export function useBookingForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [range, setRange] = useState(undefined);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Ref keeps the latest state without bloating submit deps
  const latest = useRef({ form, range });
  latest.current = { form, range };

  const updateField = useCallback((key) => (value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handlePropertyChange = useCallback((val) => {
    setForm((prev) => ({
      ...prev,
      property: val,
      room: ROOM_OPTIONS[val][0].value,
    }));
  }, []);

  const submit = useCallback(async (e) => {
    e.preventDefault();
    setErrorMsg("");
    const { form: f, range: r } = latest.current;
    const error = validateBooking({ range: r, name: f.name, email: f.email });
    if (error) {
      setErrorMsg(error);
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await axios.post(`${API}/bookings`, buildPayload(f, r));
      setStatus("success");
      setForm((prev) => ({ ...prev, name: "", email: "", phone: "", message: "" }));
      setRange(undefined);
    } catch (err) {
      setStatus("error");
      setErrorMsg(extractErrorMessage(err));
    }
  }, []);

  const targetEmail =
    PROPERTY_OPTIONS.find((p) => p.value === form.property)?.email || SITE.email;

  return {
    state: { ...form, range, status, errorMsg, targetEmail },
    setters: {
      setProperty: handlePropertyChange,
      setRoom: updateField("room"),
      setRange,
      setGuests: updateField("guests"),
      setName: updateField("name"),
      setEmail: updateField("email"),
      setPhone: updateField("phone"),
      setMessage: updateField("message"),
    },
    submit,
    minNights: MIN_NIGHTS,
  };
}
