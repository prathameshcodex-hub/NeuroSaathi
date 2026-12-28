from fastapi import APIRouter

from app.core.settings import settings


router = APIRouter(
    prefix="/system",
    tags=["System"],
)


@router.get("/status")
async def get_system_status() -> dict[str, str]:
    """Return basic information about the NeuroSaathi API."""

    return {
        "status": "operational",
        "service": settings.app_name,
        "api_version": "v1",
    }