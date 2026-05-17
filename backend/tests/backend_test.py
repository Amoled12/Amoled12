"""Backend tests for CaseVacanzeAbruzzo API (iteration 4 - content update)."""
import os
from datetime import date, timedelta

import pytest
import requests
from dotenv import load_dotenv

load_dotenv("/app/frontend/.env")

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# --- Properties ---
class TestProperties:
    def test_root_min_nights(self, client):
        r = client.get(f"{API}/", timeout=15)
        assert r.status_code == 200
        assert r.json().get("min_nights") == 2

    def test_list_properties(self, client):
        r = client.get(f"{API}/properties", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 2
        ids = [p["id"] for p in data]
        assert "la-villetta" in ids
        assert "montenero" in ids

    def test_get_la_villetta_rooms_and_prices(self, client):
        r = client.get(f"{API}/properties/la-villetta", timeout=15)
        assert r.status_code == 200
        d = r.json()
        assert d["id"] == "la-villetta"
        assert d["email"] == "prenotazioni@villalago.bedbreakfastguida.it"
        assert d.get("max_guests") == 7
        rooms_by_id = {room["id"]: room for room in d["rooms"]}
        assert set(rooms_by_id.keys()) == {"argatone", "terratta", "montagnagrande"}
        assert rooms_by_id["argatone"]["price_per_night"] == 90
        assert rooms_by_id["terratta"]["price_per_night"] == 80
        assert rooms_by_id["montagnagrande"]["price_per_night"] == 60
        assert rooms_by_id["argatone"]["name"] == "Argatone"
        assert rooms_by_id["terratta"]["name"] == "Terratta"
        assert rooms_by_id["montagnagrande"]["name"] == "Montagna Grande"

    def test_la_villetta_how_to_arrive_and_description(self, client):
        r = client.get(f"{API}/properties/la-villetta", timeout=15)
        assert r.status_code == 200
        d = r.json()
        hta = d.get("how_to_arrive", "")
        assert isinstance(hta, str) and len(hta) > 0
        assert "Cocullo" in hta
        desc = d.get("description", "")
        assert "Lago di San Domenico" in desc
        assert "PNALM" in desc

    def test_la_villetta_gallery_has_5_images(self, client):
        r = client.get(f"{API}/properties/la-villetta", timeout=15)
        d = r.json()
        gallery = d.get("gallery", [])
        assert isinstance(gallery, list)
        assert len(gallery) == 5
        for g in gallery:
            assert isinstance(g, str) and g.startswith("http")

    def test_get_montenero_pricing_tiers(self, client):
        r = client.get(f"{API}/properties/montenero", timeout=15)
        assert r.status_code == 200
        d = r.json()
        assert d["id"] == "montenero"
        assert d.get("max_guests") == 4
        tiers = d.get("pricing_tiers")
        assert isinstance(tiers, list) and len(tiers) == 3
        by_guests = {t["guests"]: t["price"] for t in tiers}
        assert by_guests == {2: 120, 3: 150, 4: 180}

    def test_montenero_description(self, client):
        r = client.get(f"{API}/properties/montenero", timeout=15)
        d = r.json()
        desc = d.get("description", "")
        assert "Pantano della Zittola" in desc
        assert "cavallo pentro" in desc

    def test_invalid_property(self, client):
        r = client.get(f"{API}/properties/does-not-exist", timeout=15)
        assert r.status_code == 404


# --- Bookings ---
class TestBookings:
    def test_create_booking_argatone(self, client):
        check_in = (date.today() + timedelta(days=10)).isoformat()
        check_out = (date.today() + timedelta(days=13)).isoformat()
        payload = {
            "property_id": "la-villetta",
            "room_id": "argatone",
            "check_in": check_in,
            "check_out": check_out,
            "guests": 2,
            "full_name": "TEST_Mario Rossi",
            "email": "TEST_mario@example.com",
            "phone": "+390000",
            "message": "TEST booking argatone",
        }
        r = client.post(f"{API}/bookings", json=payload, timeout=15)
        assert r.status_code in (200, 201), r.text
        d = r.json()
        assert "id" in d
        assert d["property_id"] == "la-villetta"
        assert d["room_id"] == "argatone"
        assert d["check_in"] == check_in
        assert d["status"] == "pending"
        assert d.get("notify_email") == "prenotazioni@villalago.bedbreakfastguida.it"

    def test_create_booking_montenero_notify_email(self, client):
        check_in = (date.today() + timedelta(days=20)).isoformat()
        check_out = (date.today() + timedelta(days=23)).isoformat()
        payload = {
            "property_id": "montenero",
            "check_in": check_in,
            "check_out": check_out,
            "guests": 3,
            "full_name": "TEST_Luigi",
            "email": "TEST_luigi@example.com",
        }
        r = client.post(f"{API}/bookings", json=payload, timeout=15)
        assert r.status_code in (200, 201), r.text
        d = r.json()
        assert d.get("notify_email") == "prenotazioni@montenero.bedbreakfastguida.it"

    def test_booking_min_nights_one_night_rejected(self, client):
        check_in = (date.today() + timedelta(days=30)).isoformat()
        check_out = (date.today() + timedelta(days=31)).isoformat()
        payload = {
            "property_id": "la-villetta",
            "check_in": check_in,
            "check_out": check_out,
            "guests": 2,
            "full_name": "TEST_X",
            "email": "TEST_x@example.com",
        }
        r = client.post(f"{API}/bookings", json=payload, timeout=15)
        assert r.status_code == 400
        detail = r.json().get("detail", "")
        assert "2 notti" in detail or "minimo" in detail

    def test_booking_invalid_dates(self, client):
        payload = {
            "property_id": "la-villetta",
            "check_in": (date.today() + timedelta(days=12)).isoformat(),
            "check_out": (date.today() + timedelta(days=10)).isoformat(),
            "guests": 2,
            "full_name": "TEST_X",
            "email": "TEST_x@example.com",
        }
        r = client.post(f"{API}/bookings", json=payload, timeout=15)
        assert r.status_code == 400

    def test_booking_invalid_property(self, client):
        payload = {
            "property_id": "fake-id",
            "check_in": (date.today() + timedelta(days=10)).isoformat(),
            "check_out": (date.today() + timedelta(days=12)).isoformat(),
            "guests": 2,
            "full_name": "TEST_X",
            "email": "TEST_x@example.com",
        }
        r = client.post(f"{API}/bookings", json=payload, timeout=15)
        assert r.status_code == 400

    def test_booking_missing_fields(self, client):
        r = client.post(f"{API}/bookings", json={"property_id": "la-villetta"}, timeout=15)
        assert r.status_code == 422

    def test_list_bookings(self, client):
        r = client.get(f"{API}/bookings", timeout=15)
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# --- Contacts ---
class TestContacts:
    def test_create_contact(self, client):
        payload = {
            "name": "TEST_Luca",
            "email": "TEST_luca@example.com",
            "subject": "Info",
            "message": "TEST contact message",
        }
        r = client.post(f"{API}/contacts", json=payload, timeout=15)
        assert r.status_code in (200, 201)
        d = r.json()
        assert "id" in d
        assert d["email"] == payload["email"]

    def test_contact_invalid_email(self, client):
        payload = {"name": "TEST_X", "email": "not-an-email", "message": "msg"}
        r = client.post(f"{API}/contacts", json=payload, timeout=15)
        assert r.status_code == 422

    def test_list_contacts(self, client):
        r = client.get(f"{API}/contacts", timeout=15)
        assert r.status_code == 200
        assert isinstance(r.json(), list)
