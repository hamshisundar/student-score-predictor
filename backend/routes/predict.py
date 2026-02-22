"""Prediction API routes."""

import logging

from fastapi import APIRouter, HTTPException

from backend.config.settings import get_settings
from backend.schemas.predict import PredictRequest, PredictResponse
from backend.services.predict_service import predict_score

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/predict", tags=["prediction"])


@router.post("", response_model=PredictResponse)
def predict(request: PredictRequest) -> PredictResponse:
    """Accept student academic details and return predicted final score."""
    try:
        return predict_score(request)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
    except FileNotFoundError as e:
        raise HTTPException(status_code=503, detail="Prediction service unavailable.") from e
    except Exception as e:
        logger.exception("Prediction failed")
        settings = get_settings()
        detail = str(e) if settings.debug else "Prediction failed."
        raise HTTPException(status_code=500, detail=detail) from e
