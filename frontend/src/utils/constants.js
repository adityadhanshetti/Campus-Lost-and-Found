import { BookOpen, FileText, Package, Shirt, Smartphone, Watch } from 'lucide-react'

export const CATEGORIES = ['Electronics', 'Documents', 'Accessories', 'Books', 'Clothing', 'Other']

export const CATEGORY_ICONS = {
  Electronics: Smartphone,
  Documents: FileText,
  Accessories: Watch,
  Books: BookOpen,
  Clothing: Shirt,
  Other: Package,
}

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '')
