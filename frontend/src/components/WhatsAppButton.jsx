import React from "react";
import { SITE } from "../data/site";

export default function WhatsAppButton() {
  const phone = SITE.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(
    "Ciao! Vorrei informazioni su un soggiorno in una delle vostre case in Abruzzo."
  );
  return (
    <a
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-button"
      aria-label="Contattaci su WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-current"
        aria-hidden="true"
      >
        <path d="M19.11 17.21c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.13s-.7.88-.86 1.06c-.16.18-.32.2-.59.07-.27-.13-1.13-.42-2.16-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.13-.61-1.47-.83-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29 0 1.35.99 2.66 1.13 2.84.14.18 1.94 2.96 4.71 4.04.66.28 1.18.45 1.58.57.66.21 1.27.18 1.74.11.53-.08 1.6-.65 1.83-1.28.23-.63.23-1.16.16-1.28-.07-.12-.25-.18-.52-.31zM16.04 5C9.94 5 5 9.94 5 16.04c0 1.93.5 3.81 1.46 5.47L5 27l5.66-1.45c1.6.87 3.41 1.34 5.27 1.34h.01c6.1 0 11.04-4.94 11.04-11.04C27 9.94 22.06 5 16.04 5zm0 19.97c-1.66 0-3.27-.45-4.69-1.29l-.34-.2-3.36.86.9-3.27-.22-.34c-.92-1.46-1.41-3.15-1.41-4.89C6.92 11.05 11 6.96 16.04 6.96s9.13 4.09 9.13 9.13c0 5.04-4.09 9.13-9.13 9.13z" />
      </svg>
    </a>
  );
}
