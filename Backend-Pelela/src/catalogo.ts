import type { Producto } from './producto'
import { productoService } from './services/productoService'

export class Catalogo {
  busqueda = ''
  productos: Producto[] = []

  async initialize(): Promise<void> {
    await this.cargarProductos()
  }

  async buscar(): Promise<void> {
    await this.cargarProductos()
  }

  private async cargarProductos(): Promise<void> {
    if (this.busqueda.trim()) {
      this.productos = await productoService.buscarProductos(this.busqueda.trim())
      return
    }

    this.productos = await productoService.obtenerProductos()
  }

  get cantidadProductos(): string {
    return `${this.productos.length} productos`
  }
}
