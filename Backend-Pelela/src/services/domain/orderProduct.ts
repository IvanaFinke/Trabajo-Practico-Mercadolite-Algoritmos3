import type { Producto } from '../../producto'

export type OrderProductJSON = {
  id: number
  title: string
  price: number
  quantity: number
  total: number
  discountPercentage: number
  discountedTotal: number
  thumbnail: string
}

export class OrderProduct {
  constructor(
    public id: number,
    public title: string,
    public price: number,
    public quantity: number,
    public total: number,
    public discountPercentage: number,
    public discountedTotal: number,
    public thumbnail: string,
  ) {}

  get precioFormateado(): string {
    return `$ ${this.price.toFixed(2)}`
  }

  get totalFormateado(): string {
    return `$ ${this.total.toFixed(2)}`
  }
}

export const toOrderProduct = ({
  id,
  title,
  price,
  quantity,
  total,
  discountPercentage,
  discountedTotal,
  thumbnail,
}: OrderProductJSON): OrderProduct =>
  new OrderProduct(
    id,
    title,
    price,
    quantity,
    total,
    discountPercentage,
    discountedTotal,
    thumbnail,
  )

export const productoToOrderProduct = (producto: Producto, cantidad: number): OrderProduct => {
  const total = producto.precio * cantidad
  const discountedTotal = total * (1 - producto.descuentoPorcentaje / 100)

  return new OrderProduct(
    producto.id,
    producto.nombre,
    producto.precio,
    cantidad,
    total,
    producto.descuentoPorcentaje,
    discountedTotal,
    producto.imagenes[0],
  )
}
