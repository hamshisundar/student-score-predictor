import { useState } from 'react'
import { predictScore } from '../api/predict'

const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say']
const COURSES = ['Engineering', 'Science', 'Arts', 'Commerce', 'Medicine', 'Law', 'Other']
const SLEEP_QUALITIES = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent']
const EXAM_DIFFICULTIES = ['Easy', 'Medium', 'Hard', 'Very Hard']
const STUDY_METHODS = ['Notes', 'Textbook', 'Video', 'Practice', 'Group Study', 'Mixed']
const FACILITY_RATINGS = [1, 2, 3, 4, 5]

const initialForm = {
  age: '',
  gender: '',
  course: '',
  study_hours: '',
  class_attendance: '',
  sleep_hours: '',
  sleep_quality: '',
  internet_access: 'Yes',
  study_method: '',
  facility_rating: '',
  exam_difficulty: '',
}

export default function StudentForm() {
  const [form, setForm] = useState(initialForm)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setError(null)
    setResult(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setResult(null)
    setLoading(true)

    const payload = {
      age: Number(form.age),
      gender: form.gender,
      course: form.course,
      study_hours: Number(form.study_hours),
      class_attendance: Number(form.class_attendance),
      sleep_hours: Number(form.sleep_hours),
      sleep_quality: form.sleep_quality,
      internet_access: form.internet_access,
      study_method: form.study_method,
      facility_rating: Number(form.facility_rating),
      exam_difficulty: form.exam_difficulty,
    }

    try {
      const data = await predictScore(payload)
      setResult(data)
    } catch (err) {
      setError(err.message || 'Prediction failed')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 shadow-sm focus:border-violet-600 focus:ring-1 focus:ring-violet-600'
  const labelClass = 'text-sm font-medium text-slate-700'

  return (
    <div className="w-full max-w-2xl mx-auto">
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">
          Student Score Predictor
        </h1>
        <p className="text-slate-600 mt-2 text-sm md:text-base">
          Enter student academic details to forecast exam performance
        </p>
      </header>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={labelClass}>Age</span>
              <input
                type="number"
                min={10}
                max={100}
                required
                value={form.age}
                onChange={(e) => update('age', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Gender</span>
              <select
                required
                value={form.gender}
                onChange={(e) => update('gender', e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {GENDERS.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className={labelClass}>Course</span>
            <select
              required
              value={form.course}
              onChange={(e) => update('course', e.target.value)}
              className={inputClass}
            >
              <option value="">Select</option>
              {COURSES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={labelClass}>Study Hours (per week)</span>
              <input
                type="number"
                min={0}
                max={168}
                step={0.5}
                required
                value={form.study_hours}
                onChange={(e) => update('study_hours', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Attendance %</span>
              <input
                type="number"
                min={0}
                max={100}
                step={0.1}
                required
                value={form.class_attendance}
                onChange={(e) => update('class_attendance', e.target.value)}
                className={inputClass}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={labelClass}>Sleep Hours</span>
              <input
                type="number"
                min={0}
                max={24}
                step={0.5}
                required
                value={form.sleep_hours}
                onChange={(e) => update('sleep_hours', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>Sleep Quality</span>
              <select
                required
                value={form.sleep_quality}
                onChange={(e) => update('sleep_quality', e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {SLEEP_QUALITIES.map((q) => (
                  <option key={q} value={q}>{q}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={labelClass}>Internet Access</span>
              <select
                value={form.internet_access}
                onChange={(e) => update('internet_access', e.target.value)}
                className={inputClass}
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>Study Method</span>
              <select
                required
                value={form.study_method}
                onChange={(e) => update('study_method', e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {STUDY_METHODS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={labelClass}>Facility Rating (1–5)</span>
              <select
                required
                value={form.facility_rating}
                onChange={(e) => update('facility_rating', e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {FACILITY_RATINGS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>Exam Difficulty</span>
              <select
                required
                value={form.exam_difficulty}
                onChange={(e) => update('exam_difficulty', e.target.value)}
                className={inputClass}
              >
                <option value="">Select</option>
                {EXAM_DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </label>
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white shadow-md hover:bg-violet-700 focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Predicting…' : 'Predict Score'}
          </button>
        </form>

        {result != null && (
          <div className="mt-6 rounded-xl bg-violet-50 border border-violet-200 p-5 animate-fade-in">
            <p className="text-sm font-medium text-slate-600 mb-1">Predicted Final Score</p>
            <p className="text-3xl font-bold text-violet-700">
              {Number(result.predicted_score).toFixed(2)}%
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
