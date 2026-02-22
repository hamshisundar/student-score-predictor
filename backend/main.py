"""Student Score Predictor - FastAPI backend."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.config.settings import get_settings
from backend.routes.predict import router as predict_router

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    description="API for student exam score prediction.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict_router, prefix=settings.api_prefix)


@app.get("/")
def root() -> dict[str, str]:
    """Root route so opening the API URL in a browser shows instructions."""
    return {
        "service": settings.app_name,
        "message": "This is the API only. Use the prediction form at http://localhost:5173",
        "docs": "/docs",
        "health": "/health",
        "predict": f"{settings.api_prefix}/predict (POST)",
    }


@app.get("/favicon.ico", include_in_schema=False)
def favicon():
    """Avoid 404 and browser 'invalid response' for favicon requests."""
    from fastapi.responses import Response
    return Response(status_code=204)


@app.get("/health")
def health() -> dict[str, str]:
    """Health check for load balancers and monitoring."""
    return {"status": "ok", "service": settings.app_name}
