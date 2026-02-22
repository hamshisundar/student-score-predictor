/**
 * Prediction API client.
 * Default base URL: http://localhost:8001 (Student Score Predictor API).
 */

const getBaseUrl = () => import.meta.env.VITE_API_URL || 'http://localhost:8001'

/**
 * @param {{
 *   age: number
 *   gender: string
 *   course: string
 *   study_hours: number
 *   class_attendance: number
 *   sleep_hours: number
 *   sleep_quality: string
 *   internet_access: string
 *   study_method: string
 *   facility_rating: number
 *   exam_difficulty: string
 * }} payload
 * @returns {Promise<{ predicted_score: number }>}
 */
export async function predictScore(payload) {
  const base = getBaseUrl().replace(/\/$/, '')
  const url = `${base}/api/v1/predict`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) {
    const message = Array.isArray(body.detail)
      ? body.detail.map((e) => e.msg || JSON.stringify(e)).join(', ')
      : body.detail || res.statusText
    throw new Error(message || `Request failed: ${res.status}`)
  }
  return body
}
