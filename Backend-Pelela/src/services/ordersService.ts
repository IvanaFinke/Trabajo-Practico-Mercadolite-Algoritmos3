import type { Order } from '../domain/order'
import {
  type CreateOrderJSON,
  type OrderJSON,
  type OrderJSONResponse,
  toOrder,
} from './domain/ordersJSON'
import { HttpError } from './httpError'

const URL_API = 'http://localhost:9000/pedidos'

class OrderService {
  async obtenerOrders(): Promise<Order[]> {
    const response = await this.get<OrderJSONResponse>(`${URL_API}?limite=100`)

    return Promise.all(response.data.map(toOrder))
  }

  async getById(idOrder: number): Promise<Order> {
    const response = await this.get<OrderJSON>(`${URL_API}/${idOrder}`)

    return toOrder(response)
  }

  async crearOrder(order: CreateOrderJSON): Promise<Order> {
    const response = await this.post<OrderJSON>(URL_API, order)

    return toOrder(response)
  }

  async actualizarOrder(idOrder: number, order: CreateOrderJSON): Promise<Order> {
    const response = await this.put<OrderJSON>(`${URL_API}/${idOrder}`, order)

    return toOrder(response)
  }

  private async get<T>(url: string): Promise<T> {
    try {
      const response = await fetch(url)

      if (!response.ok) {
        const errorBody = await response.text().catch(() => '')
        throw this.buildHttpError(response, errorBody)
      }

      return (await response.json()) as T
    } catch (error) {
      if (error instanceof HttpError) {
        throw error
      }

      throw new Error('No pudimos conectar con el servidor. Probá de nuevo en unos minutos.', {
        cause: error,
      })
    }
  }

  private async post<T>(url: string, body: unknown): Promise<T> {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        const errorBody = await response.text().catch(() => '')
        throw this.buildHttpError(response, errorBody)
      }

      return (await response.json()) as T
    } catch (error) {
      if (error instanceof HttpError) {
        throw error
      }

      throw new Error('No pudimos conectar con el servidor. Probá de nuevo en unos minutos.', {
        cause: error,
      })
    }
  }

  private async put<T>(url: string, body: unknown): Promise<T> {
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        const errorBody = await response.text().catch(() => '')
        throw this.buildHttpError(response, errorBody)
      }

      return (await response.json()) as T
    } catch (error) {
      if (error instanceof HttpError) {
        throw error
      }

      throw new Error('No pudimos conectar con el servidor. Probá de nuevo en unos minutos.', {
        cause: error,
      })
    }
  }

  private buildHttpError(response: Response, body: string): HttpError {
    const detail = this.detailFrom(body)
    const user = response.status < 500
    const message = user
      ? (detail ?? `No se encontró lo que buscás (error ${response.status}).`)
      : 'Ocurrió un error en el servidor. Probá de nuevo en unos minutos.'
    return new HttpError(message, {
      cause: new Error(`HTTP ${response.status}${detail ? `: ${detail}` : ''}`),
      user,
    })
  }

  private detailFrom(body: string): string | undefined {
    if (!body) {
      return undefined
    }
    try {
      const { error, message } = JSON.parse(body) as { error?: string; message?: string }
      return message || error || body
    } catch {
      return body
    }
  }
}

export const orderService: OrderService = new OrderService()
