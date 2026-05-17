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
    "fuoco": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/98zmz65p_photo_2026-05-16_12-26-09.jpg",
    "acqua": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/f1u4c4oh_photo_2026-05-16_12-26-18.jpg",
    "aria": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/fyh3zjia_photo_2026-05-16_12-26-15.jpg",
    "stairs": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/7dviz8ai_photo_2026-05-16_12-26-25.jpg",
    "fireplace": "https://customer-assets.emergentagent.com/job_modernize-page/artifacts/ner73ajc_photo_2026-05-16_12-26-32.jpg",
}

PROPERTIES: List[Dict[str, Any]] = [
    {
        "id": "la-villetta",
        "name": "La Villetta",
        "location": "Villalago (AQ)",
        "type": "Casa indipendente su 2 piani",
        "email": "prenotazioni@villalago.bedbreakfastguida.it",
        "short_description": "Una villetta in pietra immersa nel cuore del Parco Nazionale d'Abruzzo, a pochi passi dal lago di Scanno.",
        "description": "La Villetta è una casa accogliente disposta su due piani, situata nel borgo storico di Villalago. Tre camere ispirate agli elementi della natura accolgono i nostri ospiti: Fuoco, Acqua e Aria. Soggiorno con camino, scala interna in legno, vista sui monti Marsicani.",
        "max_guests": 5,
        "rooms": [
            {
                "id": "fuoco",
                "name": "Fuoco",
                "type": "Matrimoniale",
                "beds": 2,
                "description": "La camera Fuoco accoglie con un letto matrimoniale in ottone, copriletto rosso a motivi tradizionali e mobili d'epoca. Luce calda, atmosfera intima.",
                "price_per_night": None,
                "amenities": ["WiFi", "Riscaldamento", "Letto matrimoniale", "Bagno condiviso"],
                "image": VILLETTA_IMAGES["fuoco"],
            },
            {
                "id": "acqua",
                "name": "Acqua",
                "type": "Matrimoniale",
                "beds": 2,
                "description": "La camera Acqua ha letto matrimoniale in ferro battuto, tendaggi color oro, balconcino con vista sul verde. Ambiente tranquillo, ideale per il riposo.",
                "price_per_night": None,
                "amenities": ["WiFi", "Riscaldamento", "Balconcino", "Bagno condiviso"],
                "image": VILLETTA_IMAGES["acqua"],
            },
            {
                "id": "aria",
                "name": "Aria",
                "type": "Singola",
                "beds": 1,
                "description": "La camera Aria è luminosa, con porta-finestra sul giardino e tendaggi arancioni. Letto singolo + lettino aggiuntivo su richiesta.",
                "price_per_night": None,
                "amenities": ["WiFi", "Riscaldamento", "Vista giardino", "Bagno condiviso"],
                "image": VILLETTA_IMAGES["aria"],
            },
        ],
        "amenities": ["WiFi gratuito", "Riscaldamento", "Cucina attrezzata", "Camino", "Parcheggio nelle vicinanze", "Casa su 2 piani"],
        "image": "https://images.unsplash.com/photo-1760681555936-9ed26729ff92?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwyfHxpdGFsaWFuJTIwc3RvbmUlMjBob3VzZSUyMHJ1c3RpY3xlbnwwfHx8fDE3NzgwOTE2MDd8MA&ixlib=rb-4.1.0&q=85",
        "gallery": [
            VILLETTA_IMAGES["fireplace"],
            VILLETTA_IMAGES["stairs"],
            VILLETTA_IMAGES["fuoco"],
            VILLETTA_IMAGES["acqua"],
            VILLETTA_IMAGES["aria"],
        ],
    },
    {
        "id": "montenero",
        "name": "Appartamento Montenero",
        "location": "Montenero Valcocchiara (IS)",
        "type": "Appartamento intero",
        "email": "prenotazioni@montenero.bedbreakfastguida.it",
        "short_description": "Un appartamento intero con vista montagna nel borgo molisano di Montenero Valcocchiara.",
        "description": "Appartamento intero affittato come unità unica, con una camera matrimoniale e possibilità di aggiungere due letti singoli per un totale di 3 posti letto. Vista montagna diretta e parcheggio comodo sulla piazzetta del borgo.",
        "max_guests": 3,
        "rooms": [
            {
                "id": "matrimoniale",
                "name": "Camera matrimoniale + 2 letti aggiuntivi",
                "type": "Matrimoniale + 2 singoli (opzionali)",
                "beds": 3,
                "description": "La camera principale è matrimoniale; su richiesta vengono aggiunti due letti singoli per ospitare fino a 3 persone in totale.",
                "price_per_night": 110,
                "amenities": ["WiFi", "Vista montagna", "Parcheggio sulla piazzetta", "Riscaldamento"],
            }
        ],
        "amenities": ["WiFi gratuito", "Riscaldamento", "Vista montagna", "Parcheggio sulla piazzetta", "Cucina attrezzata", "Appartamento intero"],
        "image": "https://images.unsplash.com/photo-1759062012140-b6bec419fde8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwc3RvbmUlMjBob3VzZSUyMHJ1c3RpY3xlbnwwfHx8fDE3NzgwOTE2MDd8MA&ixlib=rb-4.1.0&q=85",
        "price_per_night": 110,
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
