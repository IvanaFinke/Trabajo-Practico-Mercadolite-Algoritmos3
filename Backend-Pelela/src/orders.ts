import type { Order } from './domain/order'
import { handleError } from './services/errorHandler'
import { orderService } from './services/ordersService'

export class Orders {
  indice = 1
  textoABuscar = ''
  orders: Order[] = []
  criterio = ''
  mensajeError = ''

  async initialize(): Promise<void> {
    await this.cargarOrders()
  }

  async cargarOrders(): Promise<void> {
    try {
      this.orders = await orderService.obtenerOrders()
    } catch (error) {
      handleError(error, this)
    }
  }

  async buscar(): Promise<void> {
    this.criterio = this.textoABuscar

    try {
      if (this.criterio.trim() === '') {
        this.orders = await orderService.obtenerOrders()
      } else {
        this.orders = await orderService.buscarOrders(this.criterio)
      }
    } catch (error) {
      handleError(error, this)
    }
  }

  get ordersAmount(): string {
    return this.orders.length + ' Pedidos'
  }

  get noOrders(): boolean {
    return this.orders.length === 0
  }

  get noOrdersContainerClass(): string {
    if (this.noOrders) {
      return 'no-orders-display'
    }
    return ''
  }
}
