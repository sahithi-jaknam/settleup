import axios from 'axios'

export const API_BASE_URL = 'http://localhost:8080/api'

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

/**
 * Normalise every failure so callers can show `error.message` in a toast.
 * The backend always answers errors with {"message": "..."}.
 */
client.interceptors.response.use(
  (response) => response,
  (error) => {
    let message
    if (error.response) {
      message = error.response.data?.message || `Request failed (${error.response.status})`
    } else if (error.request) {
      message = 'Cannot reach the SettleUp server. Is the backend running on port 8080?'
    } else {
      message = error.message || 'Something went wrong'
    }
    error.message = message
    error.status = error.response?.status
    return Promise.reject(error)
  },
)

export default client
