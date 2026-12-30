import type { Producto } from '../producto'
import { type ProductoJSON, type ProductoJSONResponse, toProducto } from './domain/productoJSON'
import { HttpError } from './httpError'

const URL_API = 'https://dummyjson.com/products'

class ProductoService {
  async obtenerProductos(): Promise<Producto[]> {
    const response = await this.get<ProductoJSONResponse>(`${URL_API}`)
    return response.products.map(toProducto)
  }

  async buscarProductos(productoBusqueda: string): Promise<Producto[]> {
    const response = await this.get<ProductoJSONResponse>(
      `${URL_API}/search/?q=${productoBusqueda}`,
    )
    return response.products.map(toProducto)
  }

  async datosProducto(idProducto: number): Promise<Producto> {
    const response = await this.get<ProductoJSON>(`${URL_API}/${idProducto}`)
    return toProducto(response)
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

export const productoService: ProductoService = new ProductoService()
