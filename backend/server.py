from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, date


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

MIN_NIGHTS: int = 2

mongo_url: str = os.environ['MONGO_URL']
client: AsyncIOMotorClient = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app: FastAPI = FastAPI(title="CaseVacanzeAbruzzo API")
api_router: APIRouter = APIRouter(prefix="/api")


# ------------------ Models ------------------

class BookingCreate(BaseModel):
    property_id: str
    room_id: Optional[str] = None
    check_in: date
    check_out: date
    guests: int = Field(ge=1, le=10)
    full_name: str
    email: EmailStr
    phone: Optional[str] = None
    message: Optional[str] = None


class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    property_id: str
    room_id: Optional[str] = None
    check_in: str
    check_out: str
    guests: int
    full_name: str
    email: str
    phone: Optional[str] = None
    message: Optional[str] = None
    status: str = "pending"
    notify_email: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    subject: Optional[str] = None
    message: str


class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: Optional[str] = None
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ------------------ Static data ------------------

VILLETTA_IMAGES = {
    "argatone": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/98zmz65p_photo_2026-05-16_12-26-09.jpg",
    "terratta": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/f1u4c4oh_photo_2026-05-16_12-26-18.jpg",
    "montagnagrande": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/fyh3zjia_photo_2026-05-16_12-26-15.jpg",
    "stairs": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/7dviz8ai_photo_2026-05-16_12-26-25.jpg",
    "fireplace": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/ner73ajc_photo_2026-05-16_12-26-32.jpg",
}

VILLALAGO_DESCRIPTION = (
    "Due camere doppie e una camera con divano letto, con uso comune di cucina e "
    "soggiorno, nell'incantevole paese di Villalago, che ospita la Riserva Naturale "
    "Regionale Lago di San Domenico e Lago Pio, nell'alta Valle del Sagittario. "
    "Si raggiunge da Sulmona dopo la panoramicissima strada delle Gole del Sagittario.\n\n"
    "L'abitazione è vicinissima allo splendido lago di San Domenico e all'Eremo che "
    "dà il nome a questo lago montano, raggiungibili con una facile escursione. "
    "Siamo anche a pochi minuti dal meraviglioso paese di Scanno e dal suo omonimo "
    "lago, dove in estate ci si può rinfrescare con un bagno rigenerante.\n\n"
    "Ci si trova immersi in un contesto naturale unico, con paesaggi indimenticabili. "
    "Sarà molto facile osservare branchi di cervi in natura, anche dalla finestra "
    "della propria camera. Villalago è infatti nel territorio del Parco Nazionale "
    "d'Abruzzo, Lazio e Molise (PNALM), in provincia dell'Aquila: il borgo, noto per "
    "il lago di San Domenico e il lago Pio, è circondato dalle montagne del parco. "
    "Svariate sono le escursioni naturalistiche che si possono effettuare in "
    "quest'area, e Villalago sarà il vostro campo base ideale."
)

MONTENERO_DESCRIPTION = (
    "Intero appartamento con cucina e soggiorno a Montenero Val Cocchiara, "
    "suggestivo borgo medievale nel cuore dell'Appennino molisano, noto per il "
    "“Pantano”, un'area umida naturale dove sorge il torrente della Zittola e dove "
    "pascolano cavalli allo stato brado.\n\n"
    "Il Pantano della Zittola è un'estesa zona umida di grande valore naturalistico, "
    "alimentata da 25 sorgenti perenni. È famoso per la presenza del cavallo pentro, "
    "una razza autoctona che vive allo stato brado.\n\n"
    "L'abitazione è al centro del borgo, in zona senza traffico veicolare: si "
    "parcheggia nella piazza centrale e si cammina per circa cento metri per "
    "raggiungere casa. Montenero Val Cocchiara offre un'esperienza di immersione "
    "nella natura incontaminata e nel silenzio, ideale per gli amanti della natura "
    "e delle attività a piedi e a cavallo. Raggiungibile da Castel di Sangro in 5 "
    "minuti di auto, si entra in un mondo appartato, fuori dai circuiti turistici "
    "di massa, in una tranquillità quasi inaspettata."
)

PROPERTIES: List[Dict[str, Any]] = [
    {
        "id": "la-villetta",
        "name": "La Villetta",
        "location": "Villalago (AQ)",
        "type": "Casa su 2 piani · Camere con cucina e soggiorno in comune",
        "email": "prenotazioni@villalago.bedbreakfastguida.it",
        "short_description": (
            "Due camere doppie e una camera con divano letto matrimoniale, "
            "uso comune di cucina e soggiorno con camino, nel cuore del PNALM "
            "a pochi passi dal lago di San Domenico e da Scanno."
        ),
        "description": VILLALAGO_DESCRIPTION,
        "how_to_arrive": (
            "Per chi arriva da Roma o da Pescara: uscita autostradale Cocullo, "
            "proseguendo in direzione Anversa degli Abruzzi e poi Villalago."
        ),
        "max_guests": 7,
        "rooms": [
            {
                "id": "argatone",
                "name": "Argatone",
                "mountain_meta": "Monte Argatone — 2.149 m, Marsicani",
                "type": "Camera doppia matrimoniale",
                "beds": 2,
                "description": (
                    "Camera doppia con letto matrimoniale in ottone, copriletto "
                    "tradizionale rosso e mobili d'epoca. Luce calda, atmosfera "
                    "intima. Prende il nome dal Monte Argatone, una delle cime "
                    "più imponenti dei Marsicani."
                ),
                "price_per_night": 90,
                "amenities": ["WiFi", "Riscaldamento", "Letto matrimoniale", "Bagno condiviso"],
                "image": VILLETTA_IMAGES["argatone"],
            },
            {
                "id": "terratta",
                "name": "Terratta",
                "mountain_meta": "Monte Terratta — 2.208 m, Marsicani",
                "type": "Camera doppia matrimoniale",
                "beds": 2,
                "description": (
                    "Camera doppia con letto matrimoniale in ferro battuto, "
                    "tessuti decorati color oro e balconcino sul verde. Tranquilla "
                    "e luminosa. Dedicata al Monte Terratta, una delle vette "
                    "che dominano il Lago di Scanno."
                ),
                "price_per_night": 80,
                "amenities": ["WiFi", "Riscaldamento", "Balconcino", "Bagno condiviso"],
                "image": VILLETTA_IMAGES["terratta"],
            },
            {
                "id": "montagnagrande",
                "name": "Montagna Grande",
                "mountain_meta": "Montagna Grande di Villalago — 1.773 m",
                "type": "Letto singolo + divano letto matrimoniale · fino a 3 ospiti",
                "beds": 3,
                "description": (
                    "Camera luminosa con porta-finestra sul giardino, dotata di "
                    "letto singolo e divano letto matrimoniale. Ideale per coppie, "
                    "piccoli gruppi o viaggiatori singoli. Su valutazione, il "
                    "letto singolo può essere spostato in una camera doppia "
                    "per chi viaggia in famiglia."
                ),
                "price_per_night": 60,
                "amenities": ["WiFi", "Riscaldamento", "Vista giardino", "Divano letto matrimoniale", "Bagno condiviso"],
                "image": VILLETTA_IMAGES["montagnagrande"],
            },
        ],
        "amenities": [
            "WiFi gratuito",
            "Riscaldamento",
            "Cucina attrezzata (uso comune)",
            "Soggiorno con camino",
            "Parcheggio nelle vicinanze",
            "Casa su 2 piani",
            "Nel cuore del PNALM",
            "Avvistamento cervi possibile",
        ],
        "image": "https://images.unsplash.com/photo-1760681555936-9ed26729ff92?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwyfHxpdGFsaWFuJTIwc3RvbmUlMjBob3VzZSUyMHJ1c3RpY3xlbnwwfHx8fDE3NzgwOTE2MDd8MA&ixlib=rb-4.1.0&q=85",
        "gallery": [
            VILLETTA_IMAGES["fireplace"],
            VILLETTA_IMAGES["stairs"],
            VILLETTA_IMAGES["argatone"],
            VILLETTA_IMAGES["terratta"],
            VILLETTA_IMAGES["montagnagrande"],
        ],
    },
    {
        "id": "montenero",
        "name": "Appartamento Montenero",
        "location": "Montenero Val Cocchiara (IS)",
        "type": "Appartamento intero · cucina e soggiorno",
        "email": "prenotazioni@montenero.bedbreakfastguida.it",
        "short_description": (
            "Appartamento intero nel cuore del borgo medievale, a 5 minuti da "
            "Castel di Sangro. Affaccio sul Pantano della Zittola e sui cavalli "
            "pentri allo stato brado."
        ),
        "description": MONTENERO_DESCRIPTION,
        "max_guests": 4,
        "rooms": [
            {
                "id": "appartamento-intero",
                "name": "Appartamento intero",
                "type": "Camera matrimoniale + 2 letti singoli aggiuntivi",
                "beds": 4,
                "description": (
                    "Camera matrimoniale principale; su richiesta vengono aggiunti "
                    "uno o due letti singoli per ospitare fino a 4 persone in totale. "
                    "Cucina e soggiorno indipendenti."
                ),
                "price_per_night": 120,
                "amenities": ["WiFi", "Vista montagna", "Cucina indipendente", "Riscaldamento"],
            }
        ],
        "pricing_tiers": [
            {"guests": 2, "price": 120, "label": "2 ospiti"},
            {"guests": 3, "price": 150, "label": "3 ospiti"},
            {"guests": 4, "price": 180, "label": "4 ospiti"},
        ],
        "amenities": [
            "WiFi gratuito",
            "Riscaldamento",
            "Vista montagna",
            "Parcheggio sulla piazzetta",
            "Cucina attrezzata",
            "Appartamento intero",
            "Borgo senza traffico (~100 m a piedi)",
            "A 5 minuti da Castel di Sangro",
        ],
        "image": "https://images.unsplash.com/photo-1759062012140-b6bec419fde8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwc3RvbmUlMjBob3VzZSUyMHJ1c3RpY3xlbnwwfHx8fDE3NzgwOTE2MDd8MA&ixlib=rb-4.1.0&q=85",
        "price_per_night": 120,
        "gallery": [],
    },
]

VALID_PROPERTY_IDS: List[str] = [p["id"] for p in PROPERTIES]
PROPERTY_EMAILS: Dict[str, str] = {p["id"]: p["email"] for p in PROPERTIES}


# ------------------ Routes ------------------

@api_router.get("/")
async def root() -> Dict[str, Any]:
    return {"message": "CaseVacanzeAbruzzo API", "min_nights": MIN_NIGHTS}


@api_router.get("/properties")
async def get_properties() -> List[Dict[str, Any]]:
    return PROPERTIES


@api_router.get("/properties/{property_id}")
async def get_property(property_id: str) -> Dict[str, Any]:
    for prop in PROPERTIES:
        if prop["id"] == property_id:
            return prop
    raise HTTPException(status_code=404, detail="Property not found")


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate) -> Booking:
    if payload.check_out <= payload.check_in:
        raise HTTPException(status_code=400, detail="La data di check-out deve essere successiva al check-in.")

    nights = (payload.check_out - payload.check_in).days
    if nights < MIN_NIGHTS:
        raise HTTPException(
            status_code=400,
            detail=f"Il soggiorno minimo è di {MIN_NIGHTS} notti.",
        )

    if payload.property_id not in VALID_PROPERTY_IDS:
        raise HTTPException(status_code=400, detail="Struttura non valida.")

    booking = Booking(
        property_id=payload.property_id,
        room_id=payload.room_id,
        check_in=payload.check_in.isoformat(),
        check_out=payload.check_out.isoformat(),
        guests=payload.guests,
        full_name=payload.full_name,
        email=payload.email,
        phone=payload.phone,
        message=payload.message,
        notify_email=PROPERTY_EMAILS.get(payload.property_id),
    )
    await db.bookings.insert_one(booking.model_dump())
    return booking


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings() -> List[Dict[str, Any]]:
    return await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)


@api_router.post("/contacts", response_model=Contact)
async def create_contact(payload: ContactCreate) -> Contact:
    contact = Contact(**payload.model_dump())
    await db.contacts.insert_one(contact.model_dump())
    return contact


@api_router.get("/contacts", response_model=List[Contact])
async def list_contacts() -> List[Dict[str, Any]]:
    return await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger: logging.Logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client() -> None:
    client.close()
