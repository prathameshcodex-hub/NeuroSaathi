from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_root_endpoint():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json() == {
        "message": "Welcome to NeuroSaathi API",
        "status": "running",
    }


def test_health_endpoint():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "healthy",
        "service": "NeuroSaathi API",
    }


def test_api_documentation_is_available():
    response = client.get("/openapi.json")

    assert response.status_code == 200
    assert response.json()["info"]["title"] == "NeuroSaathi API"


def test_system_status_endpoint():
    response = client.get("/api/v1/system/status")

    assert response.status_code == 200
    assert response.json() == {
        "status": "operational",
        "service": "NeuroSaathi API",
        "api_version": "v1",
    }