export interface PaginaElementoJSON<T> {
  page: number
  hasMore: boolean
  data: T[]
}