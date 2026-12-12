import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

let onUnauthorized = null
let onForbidden = null

export const setApiAuthHandlers = ({ handleUnauthorized, handleForbidden }) => {
  onUnauthorized = handleUnauthorized
  onForbidden = handleForbidden
}

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 20000,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status

    if (status === 401 && typeof onUnauthorized === 'function') {
      onUnauthorized(error)
    }

    if (status === 403 && typeof onForbidden === 'function') {
      onForbidden(error)
    }

    const message = error?.response?.data?.message || error?.message || 'Request failed'
    return Promise.reject({ ...error, normalizedMessage: message })
  },
)

export default api
