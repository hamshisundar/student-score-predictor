"""Request/response schemas for the predict endpoint. Aligned with Kaggle training columns."""

from pydantic import BaseModel, Field


class PredictRequest(BaseModel):
    """Request body for score prediction. Field names match training dataset columns."""

    age: int = Field(..., ge=10, le=100, description="Student age")
    gender: str = Field(..., min_length=1, max_length=50)
    course: str = Field(..., min_length=1, max_length=100)
    study_hours: float = Field(..., ge=0, le=168, description="Study hours per week")
    class_attendance: float = Field(..., ge=0, le=100, description="Attendance percentage")
    sleep_hours: float = Field(..., ge=0, le=24)
    sleep_quality: str = Field(..., min_length=1, max_length=50)
    internet_access: str = Field(..., pattern="^(Yes|No)$")
    study_method: str = Field(..., min_length=1, max_length=100)
    facility_rating: int = Field(..., ge=1, le=5)
    exam_difficulty: str = Field(..., min_length=1, max_length=50)

    class Config:
        json_schema_extra = {
            "example": {
                "age": 20,
                "gender": "Male",
                "course": "Engineering",
                "study_hours": 15.5,
                "class_attendance": 85.0,
                "sleep_hours": 7.0,
                "sleep_quality": "Good",
                "internet_access": "Yes",
                "study_method": "Notes",
                "facility_rating": 4,
                "exam_difficulty": "Medium",
            }
        }


class PredictResponse(BaseModel):
    """Response body for score prediction."""

    predicted_score: float = Field(..., ge=0, description="Predicted final score")

    class Config:
        json_schema_extra = {"example": {"predicted_score": 72.5}}
