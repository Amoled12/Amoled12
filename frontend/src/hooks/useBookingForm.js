import { useState, useCallback } from "react";
import axios from "axios";
import { format } from "date-fns";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const PROPERTY_OPTIONS = [
  { value: "la-villetta", label: "La Villetta — Villalago" },
  { value: "montenero", label: "Appartamento — Montenero Valcocchiara" },
];

export const ROOM_OPTIONS = {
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

function validateBooking({ range, name, email }) {
  if (!range?.from || !range?.to) {
    return "Seleziona le date di check-in e check-out.";
  }
  if (!name || !email) {
    return "Nome ed email sono obbligatori.";
  }
  return null;
}

export function useBookingForm() {
  const [property, setProperty] = useState("la-villetta");
  const [room, setRoom] = useState("fuoco");
  const [range, setRange] = useState(undefined);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handlePropertyChange = useCallback((val) => {
    setProperty(val);
    setRoom(ROOM_OPTIONS[val][0].value);
  }, []);

  const reset = useCallback(() => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setRange(undefined);
  }, []);

  const submit = useCallback(
    async (e) => {
      e.preventDefault();
      setErrorMsg("");

      const error = validateBooking({ range, name, email });
      if (error) {
        setErrorMsg(error);
        setStatus("error");
        return;
      }

      setStatus("loading");
      try {
        await axios.post(`${API}/bookings`, {
          property_id: property,
          room_id: room,
          check_in: format(range.from, "yyyy-MM-dd"),
          check_out: format(range.to, "yyyy-MM-dd"),
          guests: Number(guests),
          full_name: name,
          email,
          phone: phone || null,
          message: message || null,
        });
        setStatus("success");
        reset();
      } catch (err) {
        setStatus("error");
        setErrorMsg(
          err?.response?.data?.detail ||
            "Si è verificato un errore. Riprova o scrivici via email.",
        );
      }
    },
    [property, room, range, guests, name, email, phone, message, reset],
  );

  return {
    state: { property, room, range, guests, name, email, phone, message, status, errorMsg },
    setters: { setProperty: handlePropertyChange, setRoom, setRange, setGuests, setName, setEmail, setPhone, setMessage },
    submit,
  };
}
