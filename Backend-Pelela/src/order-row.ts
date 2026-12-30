import { router } from 'pelelajs'
import { type Order, Status } from './domain/order'
import { orderService } from './services/ordersService'
import { handleError } from './services/errorHandler'

export class OrderRow {
  order!: Order
  indiceActual!: number
  indice!: number
  mensajeError = ''

  get orderLabel(): string {
    return `Pedido #${this.order.id}`
  }

  get OrdersInformation(): string {
    return `Cant. ${this.order.product.quantity} - ${this.order.fecha}`
  }

  get orderName(): string {
    return this.order.product.title
  }

  get orderAttention(): string {
    return this.order.product.totalFormateado
  }

  get isConfirmed(): boolean {
    return this.order.status === Status.CONFIRMED
  }

  get isConfirmedLabel(): string {
    return 'Confirmado'
  }

  get isPending(): boolean {
    return this.order.status === Status.PENDING
  }

  get isPendingLabel(): string {
    return 'Pendiente'
  }

  get isCanceled(): boolean {
    return this.order.status === Status.CANCELED
  }

  get isCanceledLabel(): string {
    return 'Cancelado'
  }

  get cancelClass(): string {
    return this.order.status === Status.CONFIRMED || this.order.status === Status.CANCELED
      ? 'not-displayed'
      : ''
  }

  goToOrderRow(): void {
    router.navigateTo('/pedido/' + this.order.id)
  }

  
async cancelOrder(): Promise<void> {
  try {
    await orderService.actualizarOrder(this.order.id, {
      id: this.order.id,
      cliente: this.order.datosDelCliente.fullName,
      email: this.order.datosDelCliente.email,
      phone: this.order.datosDelCliente.phone,
      direccion: this.order.datosDelCliente.address,
      localidad: this.order.datosDelCliente.locality,
      producto: this.order.product.title,
      idProducto: this.order.product.id,
      estado: 'CANCELED',
      cantidad: this.order.product.quantity,
    })

    router.navigateTo('/mis-pedidos')
  } catch (error) {
    handleError(error, this)
  }
}

}
