from pathlib import Path
from typing import Literal

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"

app = FastAPI(
    title="AniForge AI",
    description="A starter API for planning AI-assisted animation clips.",
    version="0.1.0",
)

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


class GenerationRequest(BaseModel):
    prompt: str = Field(min_length=10, max_length=2000)
    style: Literal["2D Anime", "3D Fantasy", "Cinematic 3D"]
    duration_seconds: Literal[5, 10, 15, 30]


@app.get("/", include_in_schema=False)
def home() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "project": "AniForge AI"}


@app.post("/api/generate")
def submit_generation(request: GenerationRequest) -> dict[str, object]:
    """Validate an animation request without pretending to render a video."""
    return {
        "status": "demo_only",
        "message": (
            "Your request was received. Video generation is not connected yet, "
            "so no video file was created."
        ),
        "request": {
            "prompt": request.prompt,
            "style": request.style,
            "duration_seconds": request.duration_seconds,
        },
    }
