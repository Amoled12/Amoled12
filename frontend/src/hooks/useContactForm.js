import { useState, useCallback, useRef } from "react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

function validateContact({ name, email, message }) {
  if (!name || !email || !message) {
    return "Nome, email e messaggio sono obbligatori.";
  }
  return null;
}

function extractErrorMessage(err) {
  return (
    err?.response?.data?.detail ||
    "Si è verificato un errore. Riprova più tardi."
  );
}

const INITIAL_CONTACT = { name: "", email: "", subject: "", message: "" };

export function useContactForm() {
  const [form, setForm] = useState(INITIAL_CONTACT);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const latest = useRef(form);
  latest.current = form;

  const updateField = useCallback((key) => (value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  const submit = useCallback(async (e) => {
    e.preventDefault();
    const f = latest.current;
    const error = validateContact(f);
    if (error) {
      setErrorMsg(error);
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await axios.post(`${API}/contacts`, {
        name: f.name,
        email: f.email,
        subject: f.subject || null,
        message: f.message,
      });
      setStatus("success");
      setForm(INITIAL_CONTACT);
    } catch (err) {
      setStatus("error");
      setErrorMsg(extractErrorMessage(err));
    }
  }, []);

  return {
    state: { ...form, status, errorMsg },
    setters: {
      setName: updateField("name"),
      setEmail: updateField("email"),
      setSubject: updateField("subject"),
      setMessage: updateField("message"),
    },
    submit,
  };
}
