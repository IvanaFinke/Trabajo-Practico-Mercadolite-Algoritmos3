import { ClientData, DeliverMethod, Order, toStatus } from '../../domain/order'
import { productoService } from '../productoService'
import { productoToOrderProduct } from './orderProduct'

export type OrderJSON = {
  id: number
  cliente: string
  email: string
  phone: string
  direccion: string
  localidad: string
  producto: string
  idProducto: number | null
  estado: string
  cantidad: number
}

export type OrderJSONResponse = {
  page: number
  hasMore: boolean
  data: OrderJSON[]
}

export type CreateOrderJSON = {
  id: number | null
  cliente: string
  email: string
  phone: string
  direccion: string
  localidad: string
  producto: string
  idProducto: number | null
  estado: string
  cantidad: number
}

export const toOrder = async (json: OrderJSON): Promise<Order> => {
  const product = json.idProducto
    ? await productoService.datosProducto(json.idProducto)
    : undefined

  if (!product) {
    throw new Error(`No se pudo recuperar el producto ${json.idProducto}`)
  }

   const orderProduct = productoToOrderProduct(product, json.cantidad)

  return new Order(
    json.id,
    orderProduct,
    toStatus(json.estado),
    new Date().toISOString(),
    new ClientData(
      json.cliente,
      json.email,
      json.phone,
      json.localidad,
      json.direccion,
      DeliverMethod.HOME_DELIVERY,
    ),
  )

}
