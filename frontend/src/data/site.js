// Centralized site data - easy to edit
export const SITE = {
  brand: "Case Vacanze Abruzzo",
  parentBrand: "Guida Escursionismo",
  domain: "casevacanzabruzzo.bedbreakfastguida.it",
  email: "prenotazioni@bedbreakfastguida.it", // general fallback
  emails: {
    villalago: "prenotazioni@villalago.bedbreakfastguida.it",
    montenero: "prenotazioni@montenero.bedbreakfastguida.it",
  },
  phone: "+39 347 557 5453",
  phoneTel: "+393475575453",
  whatsapp: "393475575453", // digits only for wa.me
  whatsappDisplay: "+39 347 557 5453",
  tagline: "Abruzzo, Forte e Gentile.",
  description:
    "Case vacanze in pietra a Villalago e Montenero Valcocchiara, ed escursioni guidate dalla Majella al Gran Sasso.",
  minNights: 2,
};

export const HERO = {
  overline: "Case Vacanze Abruzzo — Villalago · Montenero V.",
  title: "Cammina, dormi,\nrespira l'Abruzzo.",
  body:
    "Due case in pietra dove tornare la sera, scaldati dal camino. Ed escursioni guidate sulla Majella, sul Gran Sasso e nei Parchi Nazionali.",
  image:
    "https://images.unsplash.com/photo-1716024804086-7d3bc5cb916a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxhYnJ1enpvJTIwbW91bnRhaW4lMjBsYW5kc2NhcGV8ZW58MHx8fHwxNzc4MDkxNjA3fDA&ixlib=rb-4.1.0&q=85",
};

export const ESCURSIONISMO_IMAGE =
  "https://images.unsplash.com/photo-1686644639739-9e22b9d49b1f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwyfHxoaWtlcnMlMjBtb3VudGFpbiUyMG5hdHVyZXxlbnwwfHx8fDE3NzgwOTE2MDd8MA&ixlib=rb-4.1.0&q=85";

// Real photos from La Villetta - Villalago. Keys match room ids.
export const ROOM_IMAGES = {
  argatone:
    "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/98zmz65p_photo_2026-05-16_12-26-09.jpg",
  terratta:
    "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/f1u4c4oh_photo_2026-05-16_12-26-18.jpg",
  montagnagrande:
    "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/fyh3zjia_photo_2026-05-16_12-26-15.jpg",
};

export const VILLETTA_GALLERY = [
  {
    src: "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/ner73ajc_photo_2026-05-16_12-26-32.jpg",
    alt: "Il camino acceso del soggiorno",
    caption: "Soggiorno con camino",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/7dviz8ai_photo_2026-05-16_12-26-25.jpg",
    alt: "Scale che portano al piano superiore",
    caption: "Scala interna",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/98zmz65p_photo_2026-05-16_12-26-09.jpg",
    alt: "Camera Argatone - letto matrimoniale in ottone",
    caption: "Camera Argatone",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/f1u4c4oh_photo_2026-05-16_12-26-18.jpg",
    alt: "Camera Terratta - tessuti decorati e luce dorata",
    caption: "Camera Terratta",
  },
  {
    src: "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/fyh3zjia_photo_2026-05-16_12-26-15.jpg",
    alt: "Camera Montagna Grande - luminosa con porta-finestra sul giardino",
    caption: "Camera Montagna Grande",
  },
];

export const BLOG_POSTS = [
  {
    id: 1,
    date: "03 Ago 2018",
    title: "Eclissi di Luna sulla Majella e alba da Monte Amaro",
    excerpt:
      "Partiamo verso le 19:00 dalla piazza di Campo di Giove. Una notte intera tra cielo stellato, ombra della Terra e prima luce sulla cima più alta dell'Appennino centrale.",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    date: "23 Mag 2018",
    title: "Gran Sasso d'Italia: le Dolomiti appenniniche",
    excerpt:
      "Ogni volta che ti ci trovi davanti è come la prima volta. Calcare verticale, conche glaciali, il Corno Grande che cambia colore con il sole.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    date: "01 Mag 2018",
    title: "Abruzzo: la regione verde d'Europa",
    excerpt:
      "Camminare sull'Appennino centrale è un'emozione in ogni stagione. Tre Parchi Nazionali, un Parco Regionale, oltre cinquanta riserve.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    date: "10 Apr 2018",
    title: "Camoscio appenninico: incontri sui Marsicani",
    excerpt:
      "Sul Sirente-Velino e nel Parco d'Abruzzo, l'animale simbolo della rinascita di una specie tornata dal baratro dell'estinzione.",
    image:
      "https://images.unsplash.com/photo-1551522435-a13afa10f103?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
  },
];

export const REVIEWS = [
  {
    id: 1,
    name: "Marco e Sara",
    location: "Milano",
    text:
      "La Villetta è un sogno. Ci siamo svegliati con il profumo del pane e del bosco. La camera Acqua è di una bellezza commovente.",
    rating: 5,
  },
  {
    id: 2,
    name: "Famiglia Bianchi",
    location: "Bologna",
    text:
      "Tre giorni indimenticabili a Villalago. La guida ci ha portato sul Monte Genzana: i bambini ne parlano ancora.",
    rating: 5,
  },
  {
    id: 3,
    name: "Andrea",
    location: "Roma",
    text:
      "Appartamento di Montenero perfetto: vista da cartolina, parcheggio a due passi, silenzio. Tornerò sicuramente.",
    rating: 5,
  },
  {
    id: 4,
    name: "Hélène",
    location: "Lyon, FR",
    text:
      "Un accueil chaleureux, des paysages spectaculaires. La camera Fuoco a tonalità calde e cura nei dettagli.",
    rating: 5,
  },
];
