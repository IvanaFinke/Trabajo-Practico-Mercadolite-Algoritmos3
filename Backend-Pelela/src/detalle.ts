import { router } from 'pelelajs'
import type { Producto, Resenia } from './producto'
import { handleError } from './services/errorHandler'
import { productoService } from './services/productoService'

export class Detalle {
  producto!: Producto
  imagenes: string[] = []
  resenias: Resenia[] = []
  cantidad = 0
  imagenPrincipal = ''
  mensajeError = ''

  async initialize(): Promise<void> {
    try {
      const identificador = Number(router.urlParameters().identificador)
      const producto = await productoService.datosProducto(identificador)

      this.cantidad = producto.cantidadMinima
      this.imagenes = producto.imagenes
      this.imagenPrincipal = producto.imagenes[0]
      this.producto = producto
      this.resenias = producto.resenias
    } catch (error: unknown) {
      handleError(error, this)
    }
  }

  get miniaturas(): { imagen: string; clase: string }[] {
    return this.imagenes.map((imagen) => ({ imagen, clase: this.claseMin(imagen) }))
  }

  claseMin(imagen: string): string {
    if (imagen === this.imagenPrincipal) {
      return 'seleccionada'
    }
    return ''
  }

  seleccionarImagen({ miniatura }: { miniatura: { imagen: string } }): void {
    this.imagenPrincipal = miniatura.imagen
  }
  restar(): void {
    if (this.producto.puedeRestar(this.cantidad)) this.cantidad--
  }

  sumar(): void {
    if (this.producto.puedeAgregar(this.cantidad)) this.cantidad++
  }

  get puedeHacerPedido(): boolean {
    if (!this.producto) return false
    return this.producto.puedePedir(this.cantidad)
  }

  hacerPedido(): void {
    router.navigateTo(`/pedido/${this.producto.id}/${this.cantidad}`)
  }
}
