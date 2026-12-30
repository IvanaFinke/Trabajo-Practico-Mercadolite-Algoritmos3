import { Producto, Resenia } from '../../producto'

type ReseniaJSON = {
  rating: number
  comment: string
  date: string
  reviewerName: string
}

export type ProductoJSON = {
  id: number
  title: string
  description: string
  category: string
  price: number
  rating: number
  stock: number
  reviews: ReseniaJSON[]
  minimumOrderQuantity: number
  images: string[]
  sku: string
  discountPercentage: number
}

export type ProductoJSONResponse = {
  products: ProductoJSON[]
  total: number
  skip: number
  limit: number
}
const toResenia = ({ rating, comment, date, reviewerName }: ReseniaJSON): Resenia =>
  new Resenia(rating, comment, date, reviewerName)

export const toProducto = ({
  id,
  title,
  description,
  category,
  price,
  rating,
  stock,
  reviews,
  minimumOrderQuantity,
  images,
  sku,
  discountPercentage,
}: {
  id: number
  title: string
  description: string
  category: string
  price: number
  rating: number
  stock: number
  reviews: ReseniaJSON[]
  minimumOrderQuantity: number
  images: string[]
  sku: string
  discountPercentage: number
}): Producto =>
  new Producto(
    id,
    title,
    description,
    category,
    price,
    rating,
    stock,
    reviews.map(toResenia),
    images,
    sku,
    minimumOrderQuantity,
    discountPercentage,
  )
