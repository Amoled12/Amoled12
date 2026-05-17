# Guida Escursionismo · Case Vacanze Abruzzo — PRD

## Original Problem Statement
Modernizzare il sito esistente https://www.bedbreakfastguida.it/ (guida escursionismo in Abruzzo, dalla Majella al Gran Sasso, Parchi Nazionali) mantenendo l'identità outdoor/montagna e aggiungendo una nuova sezione **CaseVacanzeAbruzzo** per affittare:

- **La Villetta** (Villalago, AQ) — casa indipendente su 2 piani, 3 camere a tema:
  - Fuoco (matrimoniale)
  - Acqua (matrimoniale)
  - Aria (singola)
- **Appartamento** (Montenero Valcocchiara, IS) — appartamento intero, 1 matrimoniale + opzione 2 letti singoli, **€110/notte**, vista montagna, parcheggio sulla piazzetta. Totale 3 posti letto.

Email prenotazioni: `prenotazioni@bedbreakfastguida.it`

## User Personas
- **Famiglie e coppie** in cerca di natura, montagna e silenzio
- **Escursionisti** che vogliono guida certificata + alloggio in pacchetto
- **Turisti stranieri** (Francia/Germania) attratti dai Parchi Nazionali

## Architecture
- Frontend: **React 19 + Tailwind CSS** (palette Organic & Earthy: forest green / terracotta / parchment), font serif Cormorant Garamond + sans Figtree
- Backend: **FastAPI** con prefix `/api`
- DB: **MongoDB** (collections: `bookings`, `contacts`)
- WhatsApp: pulsante floating con link `wa.me`
- Mappa: OpenStreetMap embed
- Mobile responsive, smooth scroll, paper-grain texture

## Core Requirements
- Hero immersivo con immagine montagna Abruzzo
- Sezione "Le Case" con 2 strutture (cards asimmetriche)
- Pagine dettaglio per ogni casa (`/case/la-villetta`, `/case/montenero`)
- Sezione "Le Stanze" (Fuoco/Acqua/Aria) con foto generate
- Form prenotazione con calendario `react-day-picker` (italiano)
- Form contatti con mappa
- Recensioni clienti
- Blog escursioni (4 post originali riadattati)
- WhatsApp button persistente
- SEO meta tags + Open Graph
- Tutti gli elementi interattivi hanno `data-testid`

## What's Been Implemented (08 Mag 2026)
- ✅ Backend API: `GET /api/properties`, `GET /api/properties/{id}`, `POST /api/bookings`, `GET /api/bookings`, `POST /api/contacts`, `GET /api/contacts`
- ✅ Validazione Pydantic + EmailStr; controllo date check_in < check_out
- ✅ Persistenza MongoDB (UUID, datetime ISO string, no `_id` leak)
- ✅ Frontend: Header, Hero (con marquee), About, Properties, Rooms, Escursioni, Blog, Reviews, BookingForm, Contact, Footer, WhatsAppButton
- ✅ Routing: HomePage + PropertyPage `/case/:id`
- ✅ Design Organic & Earthy con texture, font serif eleganti, layout asimmetrici
- ✅ Mobile menu sheet + smooth-scroll hash navigation
- ✅ Testing iter 1: 100% backend + 100% frontend

## Code Quality Refactor (08 Mag 2026)
- ✅ Custom hooks estratti: `useBookingForm`, `useContactForm`, `useProperties`/`useProperty`, `useScrolled` per separare state e business logic dalla UI
- ✅ Sub-components estratti in `Hero` (HeroBackground/HeroCopy/HeroMeta/HeroMarquee), `Header` (Logo/DesktopNav/MobileSheet), `BookingForm` (BookingDates/BookingFields/PropertyRadioGroup/StatusBanner), `Contact` (ContactInfoColumn/ContactFormColumn/ContactStatusBanner), `PropertyPage` (PropertyHeroSection/PropertyDescription/PropertyRoomsList/RoomTile)
- ✅ `useMemo` per marquee items in Hero
- ✅ Chiavi React stabili in Reviews (`${r.id}-star-${k}`)
- ✅ `CALENDAR_DISABLED` extracted (no inline object)
- ✅ Validazione form estratta in funzioni pure (`validateBooking`, `validateContact`)
- ✅ `noValidate` su form per dare priorità alla validazione JS personalizzata in italiano
- ✅ Type hints aggiunti a tutto `server.py`
- ✅ Cleanup race condition in fetch hooks (active flag)
- ✅ Lint pulito su tutto il codice (ESLint + Ruff)
- ✅ Testing iter 2: 100% backend + 100% frontend, zero regressioni

## Real Data & Booking Rules (17 Mag 2026)
- ✅ Telefono reale: **+39 347 557 5453** (display + tel: + wa.me)
- ✅ Pulsante WhatsApp ora linkato a `https://wa.me/393475575453`
- ✅ Site name aggiornato: **casevacanzabruzzo.bedbreakfastguida.it** (titolo + footer)
- ✅ Header rebranding: "Case Vacanze Abruzzo" primario, "Guida Escursionismo" secondario
- ✅ Email per struttura:
  - Villalago: `prenotazioni@villalago.bedbreakfastguida.it`
  - Montenero: `prenotazioni@montenero.bedbreakfastguida.it`
- ✅ Backend `notify_email` salvato per ogni booking in base alla struttura selezionata
- ✅ Booking form: rimossa opzione "Tutta la villetta", solo 3 stanze (Fuoco/Acqua/Aria)
- ✅ **Soggiorno minimo 2 notti** — validazione lato JS (immediata) e lato backend (HTTP 400)
- ✅ Footer e sezione Contatti mostrano entrambe le email + telefono + WhatsApp
- ✅ Form prenotazione mostra dinamicamente a quale email arriverà la richiesta
- ✅ **Foto reali** della Villetta caricate (Fuoco, Acqua, Aria + camino + scala) usate sia nella sezione Stanze sia in una nuova **Galleria** sulla pagina dettaglio `/case/la-villetta`
- ✅ Testing iter 3: 15/15 backend test + Playwright frontend → 100% pass, zero bug

## Backlog / Next Tasks (P0/P1/P2)
**P0 — Da sostituire prima della messa online**
- Numero telefono reale (placeholder `+39 000 000 0000`)
- Numero WhatsApp reale (placeholder)
- Prezzi notte camere La Villetta (attualmente "Su richiesta")

**P1 — Miglioramenti**
- Foto reali delle stanze (attualmente foto generate + Unsplash)
- Email transazionale (SendGrid/Resend) per notificare arrivo prenotazione
- Coordinate mappa precise per Villalago + Montenero
- Pagina blog full con articoli completi (attualmente solo excerpt)
- Disponibilità reale: blocco date già prenotate sul calendario
- Multilingua (IT/EN/FR)

**P2 — Avanzato**
- Pagamenti online (Stripe) con caparra
- Dashboard admin per gestire prenotazioni
- Recensioni dinamiche con form invio
- iCal sync con Airbnb/Booking.com

## Test Credentials
N/A — tutti gli endpoint sono pubblici (request-based booking, no login).

## Files of Reference
- `/app/backend/server.py`
- `/app/frontend/src/App.js`
- `/app/frontend/src/data/site.js`
- `/app/frontend/src/components/{Header,Hero,About,Properties,Rooms,Escursioni,Blog,Reviews,BookingForm,Contact,Footer,WhatsAppButton}.jsx`
- `/app/frontend/src/pages/{HomePage,PropertyPage}.jsx`
- `/app/design_guidelines.json`
