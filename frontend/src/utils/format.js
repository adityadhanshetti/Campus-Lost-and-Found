import { API_BASE_URL } from './constants.js'

export function formatDate(value) {
  if (!value) return ''
  const [y, m, d] = String(value).slice(0, 10).split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function todayISO() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function imageSrc(imageUrl) {
  if (!imageUrl) return null
  return imageUrl.startsWith('http') ? imageUrl : `${API_BASE_URL}${imageUrl}`
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^\+?[\d\s()-]{7,15}$/

export const isEmail = (v) => EMAIL.test(v.trim())
export const isPhone = (v) => PHONE.test(v.trim())

export function contactHref(contact) {
  return isEmail(contact) ? `mailto:${contact.trim()}` : `tel:${contact.replace(/[^\d+]/g, '')}`
}
