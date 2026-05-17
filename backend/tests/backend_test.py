"""Backend tests for CaseVacanzeAbruzzo API."""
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
        d = r.json()
        assert d.get("min_nights") == 2

    def test_list_properties(self, client):
        r = client.get(f"{API}/properties", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 2
        ids = [p["id"] for p in data]
        assert "la-villetta" in ids
        assert "montenero" in ids
        prop_map = {p["id"]: p for p in data}
        assert prop_map["la-villetta"]["email"] == "prenotazioni@villalago.bedbreakfastguida.it"
        assert prop_map["montenero"]["email"] == "prenotazioni@montenero.bedbreakfastguida.it"
        # la-villetta gallery has 5 images
        gallery = prop_map["la-villetta"].get("gallery", [])
        assert isinstance(gallery, list)
        assert len(gallery) == 5
        for g in gallery:
            assert isinstance(g, str) and g.startswith("http")

    def test_get_la_villetta(self, client):
        r = client.get(f"{API}/properties/la-villetta", timeout=15)
        assert r.status_code == 200
        d = r.json()
        assert d["id"] == "la-villetta"
        room_ids = [room["id"] for room in d["rooms"]]
        assert set(room_ids) == {"fuoco", "acqua", "aria"}

    def test_get_montenero(self, client):
        r = client.get(f"{API}/properties/montenero", timeout=15)
        assert r.status_code == 200
        d = r.json()
        assert d["id"] == "montenero"
        assert d.get("price_per_night") == 110

    def test_invalid_property(self, client):
        r = client.get(f"{API}/properties/does-not-exist", timeout=15)
        assert r.status_code == 404


# --- Bookings ---
class TestBookings:
    def test_create_booking_valid(self, client):
        check_in = (date.today() + timedelta(days=10)).isoformat()
        check_out = (date.today() + timedelta(days=12)).isoformat()
        payload = {
            "property_id": "la-villetta",
            "room_id": "fuoco",
            "check_in": check_in,
            "check_out": check_out,
            "guests": 2,
            "full_name": "TEST_Mario Rossi",
            "email": "TEST_mario@example.com",
            "phone": "+390000",
            "message": "TEST booking",
        }
        r = client.post(f"{API}/bookings", json=payload, timeout=15)
        assert r.status_code in (200, 201), r.text
        d = r.json()
        assert "id" in d
        assert d["property_id"] == "la-villetta"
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
            "guests": 2,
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
        body = r.json()
        detail = body.get("detail", "")
        assert "2 notti" in detail or "minimo" in detail


    def test_booking_invalid_dates(self, client):
        check_in = (date.today() + timedelta(days=12)).isoformat()
        check_out = (date.today() + timedelta(days=10)).isoformat()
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

    def test_booking_invalid_property(self, client):
        check_in = (date.today() + timedelta(days=10)).isoformat()
        check_out = (date.today() + timedelta(days=12)).isoformat()
        payload = {
            "property_id": "fake-id",
            "check_in": check_in,
            "check_out": check_out,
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
