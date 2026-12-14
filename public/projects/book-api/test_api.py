import pytest
from fastapi.testclient import TestClient
from main import create_app

@pytest.fixture
def client(tmp_path):
    with TestClient(create_app(tmp_path / "test.sqlite3")) as test_client:
        yield test_client

def create(client, title="Python", pages=100):
    response = client.post("/books", json={"title": title, "pages": pages})
    assert response.status_code == 201
    return response.json()

def test_health(client):
    assert client.get("/health").json() == {"status": "ok"}

def test_crud(client):
    book = create(client)
    path = "/books/" + str(book["id"])
    assert client.get(path).json() == book
    assert client.patch(path, json={"pages": 120}).json()["pages"] == 120
    assert client.delete(path).status_code == 204
    assert client.get(path).status_code == 404

def test_validation(client):
    assert client.post("/books", json={"title": "", "pages": 0}).status_code == 422
    assert client.post("/books", json={"title": "   ", "pages": 10}).status_code == 422
    assert client.post("/books", json={"title": "A", "pages": True}).status_code == 422
    assert client.get("/books?limit=0").status_code == 422
    book = create(client)
    assert client.patch(f"/books/{book['id']}", json={"pages": None}).status_code == 422

def test_conflict(client):
    create(client)
    assert client.post("/books", json={"title": "Python", "pages": 10}).status_code == 409

def test_search_and_pagination(client):
    first = create(client, "Python")
    second = create(client, "SQL")
    assert client.get("/books?q=sql").json() == [second]
    assert client.get("/books?limit=1").json() == [first]
    assert client.get("/books?offset=1&limit=1").json() == [second]

def test_search_input_is_data(client):
    create(client)
    assert client.get("/books", params={"q": "' OR 1=1 --"}).json() == []
