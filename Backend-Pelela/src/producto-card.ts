import { router } from 'pelelajs'
import type { Producto } from './producto'

export class ProductoCard {
  producto!: Producto

  get stock(): string {
    return this.producto.sinStock ? 'Sin stock disponible' : `${this.producto.stock} disponibles`
  }

  get disponibilidad(): string {
    return this.producto.sinStock ? 'sinStock' : 'hayStock'
  }

  irADetalle(): void {
    router.navigateTo(`/detalle/${this.producto.id}`)
  }
}
