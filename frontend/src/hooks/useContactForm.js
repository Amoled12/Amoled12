import { useState, useCallback } from "react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

function validateContact({ name, email, message }) {
  if (!name || !email || !message) {
    return "Nome, email e messaggio sono obbligatori.";
  }
  return null;
}

export function useContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const submit = useCallback(
    async (e) => {
      e.preventDefault();
      const error = validateContact({ name, email, message });
      if (error) {
        setErrorMsg(error);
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
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } catch (err) {
        setStatus("error");
        setErrorMsg(
          err?.response?.data?.detail ||
            "Si è verificato un errore. Riprova più tardi.",
        );
      }
    },
    [name, email, subject, message],
  );

  return {
    state: { name, email, subject, message, status, errorMsg },
    setters: { setName, setEmail, setSubject, setMessage },
    submit,
  };
}
