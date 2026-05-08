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

PROPERTIES: List[Dict[str, Any]] = [
    {
        "id": "la-villetta",
        "name": "La Villetta",
        "location": "Villalago (AQ)",
        "type": "Casa indipendente su 2 piani",
        "short_description": "Una villetta in pietra immersa nel cuore del Parco Nazionale d'Abruzzo, a pochi passi dal lago di Scanno.",
        "description": "La Villetta è una casa accogliente disposta su due piani, situata nel borgo storico di Villalago. Tre camere ispirate agli elementi della natura accolgono i nostri ospiti: Fuoco, Acqua e Aria. Cucina abitabile, soggiorno con camino, vista sui monti Marsicani.",
        "max_guests": 5,
        "rooms": [
            {
                "id": "fuoco",
                "name": "Fuoco",
                "type": "Matrimoniale",
                "beds": 2,
                "description": "La camera Fuoco accoglie con tonalità calde di terracotta, biancheria in lino naturale e una luce avvolgente. Perfetta per chi cerca intimità dopo una giornata in montagna.",
                "price_per_night": None,
                "amenities": ["WiFi", "Riscaldamento", "Vista montagna", "Bagno condiviso"],
            },
            {
                "id": "acqua",
                "name": "Acqua",
                "type": "Matrimoniale",
                "beds": 2,
                "description": "La camera Acqua respira tonalità di salvia e blu profondo, ricordando il vicino lago di Scanno. Ambiente tranquillo, ideale per il riposo.",
                "price_per_night": None,
                "amenities": ["WiFi", "Riscaldamento", "Vista borgo", "Bagno condiviso"],
            },
            {
                "id": "aria",
                "name": "Aria",
                "type": "Singola",
                "beds": 1,
                "description": "La camera Aria è luminosa e ariosa, con tessuti chiari e dettagli in legno. Pensata per il viaggiatore solitario o per il terzo letto della famiglia.",
                "price_per_night": None,
                "amenities": ["WiFi", "Riscaldamento", "Luce naturale", "Bagno condiviso"],
            },
        ],
        "amenities": ["WiFi gratuito", "Riscaldamento", "Cucina attrezzata", "Camino", "Parcheggio nelle vicinanze", "Vista montagna"],
        "image": "https://images.unsplash.com/photo-1760681555936-9ed26729ff92?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwyfHxpdGFsaWFuJTIwc3RvbmUlMjBob3VzZSUyMHJ1c3RpY3xlbnwwfHx8fDE3NzgwOTE2MDd8MA&ixlib=rb-4.1.0&q=85",
    },
    {
        "id": "montenero",
        "name": "Appartamento Montenero",
        "location": "Montenero Valcocchiara (IS)",
        "type": "Appartamento intero",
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
    },
]

VALID_PROPERTY_IDS: List[str] = [p["id"] for p in PROPERTIES]


# ------------------ Routes ------------------

@api_router.get("/")
async def root() -> Dict[str, str]:
    return {"message": "CaseVacanzeAbruzzo API"}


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
