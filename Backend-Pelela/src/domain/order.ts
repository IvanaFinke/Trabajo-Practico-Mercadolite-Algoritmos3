import type { OrderProduct } from '../services/domain/orderProduct'

export enum Status {
  CANCELED,
  PENDING,
  CONFIRMED,
}

export function toStatus(estado: string): Status {
  switch (estado) {
    case 'PENDING':
      return Status.PENDING
    case 'CONFIRMED':
    case 'DELIVERED':
      return Status.CONFIRMED
    case 'CANCELED':
      return Status.CANCELED
    default:
      throw new Error(`Estado desconocido: ${estado}`)
  }
}

export enum DeliverMethod {
  HOME_DELIVERY,
  BRANCH_PICKUP,
}

export class Order {
  constructor(
    public id: number,
    public product: OrderProduct,
    public status: Status,
    public fecha: string,
    public datosDelCliente: ClientData,
  ) {}

  get totalFormateado(): string {
    return `$${this.product?.total.toFixed(2)}`
  }

  cancelar(): void {
    if (this.status === Status.PENDING) {
      this.status = Status.CANCELED
    }
  }

  confirmar(): void {
    if (this.status === Status.PENDING) {
      this.status = Status.CONFIRMED
    }
  }
}

export class ClientData {
  constructor(
    public fullName: string,
    public email: string,
    public phone: string,
    public locality: string,
    public address: string,
    public deliverMethod: DeliverMethod,
  ) {}
}
