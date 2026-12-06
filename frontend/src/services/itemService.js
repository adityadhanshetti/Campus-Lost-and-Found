import axios from 'axios'
import { API_BASE_URL } from '../utils/constants.js'

const api = axios.create({ baseURL: `${API_BASE_URL}/api` })

/** Turns any axios failure into a readable message. */
export function errorMessage(error) {
  const data = error.response?.data
  if (data?.fieldErrors && Object.keys(data.fieldErrors).length) {
    return Object.entries(data.fieldErrors).map(([f, m]) => `${f}: ${m}`).join(', ')
  }
  if (data?.message) return data.message
  if (error.code === 'ERR_NETWORK') return 'Cannot reach the server. Is the backend running?'
  return 'Something went wrong. Please try again.'
}

export const itemService = {
  list: (params) => api.get('/items', { params }).then((r) => r.data),
  byType: (type, { keyword, category } = {}) =>
    api
      .get(`/items/type/${type}`, { params: { keyword: keyword || undefined, category: category || undefined } })
      .then((r) => r.data),
  get: (id) => api.get(`/items/${id}`).then((r) => r.data),
  create: (formData) => api.post('/items', formData).then((r) => r.data),
  resolve: (id) => api.patch(`/items/${id}/resolve`).then((r) => r.data),
  remove: (id) => api.delete(`/items/${id}`),
}
