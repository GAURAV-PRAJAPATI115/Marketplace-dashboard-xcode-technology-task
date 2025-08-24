export interface Product {
  id: string
  name: string
  price: number
  stockQuantity: number
  category: string
  status: 'active' | 'out-of-stock' | 'inactive'
  description: string
  images: string
  vendor: string
  createdAt: string
  updatedAt: string
}

export interface PaginationMeta {
  currentPage: number
  totalPages: number
  totalItems: number
  itemsPerPage: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export interface ProductsResponse {
  products: Product[]
  meta: PaginationMeta
}

export const PRODUCT_CATEGORIES = [
  'Safety Equipment',
  'Industrial Tools',
  'Construction Materials',
  'Personal Protective Equipment',
  'Electrical Components',
  'Welding Supplies',
  'Hardware',
  'Maintenance Supplies'
] as const

export const PRODUCT_STATUSES = [
  'active',
  'out-of-stock',
  'inactive'
] as const

export type ProductCategory = typeof PRODUCT_CATEGORIES[number]
export type ProductStatus = typeof PRODUCT_STATUSES[number]

// Add "all" as a valid filter value
export type CategoryFilter = ProductCategory | 'all'
export type StatusFilter = ProductStatus | 'all'

export interface ProductFilters {
  category: CategoryFilter
  status: StatusFilter
  search: string
  sortBy: 'name' | 'price' | 'stockQuantity' | 'createdAt'
  sortOrder: 'asc' | 'desc'
  page: number
  limit: number
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}