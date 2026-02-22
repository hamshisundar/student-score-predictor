"""
Prediction service: loads sklearn pipeline and returns predicted score from request data.
"""

from pathlib import Path

import joblib
import numpy as np
import pandas as pd

from backend.schemas.predict import PredictRequest, PredictResponse


# ------------------------------
# Model Path
# ------------------------------
_BASE_DIR = Path(__file__).resolve().parent.parent
_MODEL_PATH = _BASE_DIR / "models" / "student_model_light.pkl"

if not _MODEL_PATH.exists():
    _MODEL_PATH = _BASE_DIR / "model" / "student_model_light.pkl"


# ------------------------------
# IMPORTANT:
# Must match EXACTLY the columns used during training
# Including ID column
# ------------------------------
EXPECTED_COLUMNS = [
    "id",
    "age",
    "gender",
    "course",
    "study_hours",
    "class_attendance",
    "internet_access",
    "sleep_hours",
    "sleep_quality",
    "study_method",
    "facility_rating",
    "exam_difficulty",
]

# Columns for StandardScaler (must be float)
NUMERIC_COLUMNS = {"id", "age", "study_hours", "class_attendance", "sleep_hours"}


_model = None


# ------------------------------
# Load model once
# ------------------------------
def _get_model():
    global _model
    if _model is None:
        if not _MODEL_PATH.exists():
            raise FileNotFoundError(f"Model file not found: {_MODEL_PATH}")
        _model = joblib.load(_MODEL_PATH)
    return _model


# ------------------------------
# Prediction Function
# ------------------------------
def predict_score(request: PredictRequest) -> PredictResponse:
    """
    Convert Pydantic request to dict,
    inject missing 'id',
    build DataFrame in exact training order,
    call model.predict(),
    return predicted score.
    """

    data = request.model_dump()

    # Inject ID (frontend does not send it)
    data["id"] = 1

    # Validate required fields
    for col in EXPECTED_COLUMNS:
        if col not in data:
            raise ValueError(f"Missing required field for prediction: {col}")

    # Numeric (StandardScaler) as float64
    for col in NUMERIC_COLUMNS:
        if col in data:
            data[col] = float(data[col])
    # All categorical columns as str so encoder uses object-dtype path (avoids isnan on int categories)
    CAT_COLUMNS = {"gender", "course", "internet_access", "sleep_quality", "study_method", "facility_rating", "exam_difficulty"}
    for col in CAT_COLUMNS:
        if col in data:
            data[col] = str(data[col]).strip()

    # Build DataFrame in exact column order
    input_df = pd.DataFrame([data], columns=EXPECTED_COLUMNS)
    input_df[list(NUMERIC_COLUMNS)] = input_df[list(NUMERIC_COLUMNS)].astype(np.float64)
    for col in CAT_COLUMNS:
        input_df[col] = input_df[col].astype(object)

    model = _get_model()
    prediction = model.predict(input_df)

    score = float(prediction[0])

    return PredictResponse(predicted_score=round(score, 2))