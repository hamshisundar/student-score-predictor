# Student Score Predictor

Production-ready full-stack web application for predicting student exam scores. The backend uses a trained sklearn pipeline (`student_model_light.pkl`); the frontend provides a form and displays the predicted score.

## Tech Stack

| Layer     | Stack                      |
|----------|----------------------------|
| Frontend | React (Vite) + TailwindCSS |
| Backend  | Python FastAPI             |
| API      | REST (JSON)                |
| Model    | sklearn pipeline (joblib)  |

## Project Structure

```
Student Score Prediction/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── config/settings.py
│   ├── routes/predict.py
│   ├── schemas/predict.py
│   ├── services/predict_service.py
│   └── models/
│       └── student_model_light.pkl
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/StudentForm.jsx
│   │   └── api/predict.js
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── .gitignore
└── README.md
```

## Setup

### Backend (Python 3.10+)

```bash
cd "Student Score Prediction"
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt
uvicorn backend.main:app --host 0.0.0.0 --port 8001
```

- API: http://localhost:8001  
- Docs: http://localhost:8001/docs  
- Health: http://localhost:8001/health  

### Frontend (Node 18+)

```bash
cd "Student Score Prediction/frontend"
npm install
npm run dev
```

- App: http://localhost:5174 (or 5175 if port in use)  
- Set `VITE_API_URL=http://localhost:8001` in `.env` if the API runs elsewhere.

## How to Run

1. **Backend:** From project root: `uvicorn backend.main:app --host 0.0.0.0 --port 8001`
2. **Frontend:** From `frontend`: `npm run dev`
3. Open the URL Vite prints (e.g. http://localhost:5174) and use the form to get predictions.

## API Reference

### POST `/api/v1/predict`

Returns predicted exam score from student academic details (sklearn pipeline).

**Request body (JSON):**

| Field              | Type   | Notes                    |
|--------------------|--------|--------------------------|
| `age`              | number | 10–100                   |
| `gender`           | string | e.g. Male, Female        |
| `course`           | string | e.g. Engineering         |
| `study_hours`      | number | 0–168 (per week)         |
| `class_attendance` | number | 0–100 (%)               |
| `sleep_hours`      | number | 0–24                     |
| `sleep_quality`    | string | e.g. Good                |
| `internet_access`  | string | "Yes" or "No"            |
| `study_method`     | string | e.g. Notes, Mixed        |
| `facility_rating`  | number | 1–5                      |
| `exam_difficulty`  | string | e.g. Medium              |

**Example:**

```bash
curl -X POST http://localhost:8001/api/v1/predict \
  -H "Content-Type: application/json" \
  -d '{"age":20,"gender":"Male","course":"Engineering","study_hours":15.5,"class_attendance":85,"sleep_hours":8,"sleep_quality":"Good","internet_access":"Yes","study_method":"Mixed","facility_rating":3,"exam_difficulty":"Medium"}'
```

**Response:** `{"predicted_score": 91.42}`

## Code Quality

- Backend: type hints, Pydantic validation, CORS, clear separation of routes/schemas/services.
- Frontend: form component, API client, loading and error states, purple/white theme.
- `.gitignore` excludes `.venv`, `node_modules`, `__pycache__`, `.env`, and build artifacts.
