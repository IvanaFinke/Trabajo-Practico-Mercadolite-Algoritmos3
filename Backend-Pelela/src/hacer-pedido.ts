import { router } from 'pelelajs'
import { Order, Status } from './domain/order'
import { orderForm } from './domain/orderForm'
import { type OrderProduct, productoToOrderProduct } from './services/domain/orderProduct'
import { handleError } from './services/errorHandler'
import { productoService } from './services/productoService'
import { orderService } from './services/ordersService'

export class HacerPedido {
  orden?: Order
  producto?: OrderProduct
  formulario: orderForm = new orderForm()
  cantidad = 1
  mensajeError = ''
  mensajeExito = ''
  imagen = ''

  async initialize(): Promise<void> {
    const { identificador, identificadorProducto, cantidad } = router.urlParameters()

    if (identificador) {
      const orden = await orderService.getById(Number(identificador))

      if (!orden) {
        handleError(new Error(`No se encontró la orden con id ${identificador}`), this)
        return
      }

      this.formulario.fullname = orden.datosDelCliente.fullName
      this.formulario.email = orden.datosDelCliente.email
      this.formulario.phone = orden.datosDelCliente.phone
      this.formulario.locality = orden.datosDelCliente.locality
      this.formulario.address = orden.datosDelCliente.address
      this.formulario.deliverMethod = orden.datosDelCliente.deliverMethod
      this.imagen = orden.product.thumbnail
      this.orden = orden
      this.cantidad = orden.product.quantity
      return
    }

    if (identificadorProducto) {
      const product = await productoService.datosProducto(Number(identificadorProducto))

      if (!product) {
        handleError(new Error(`No se encontró el producto con id ${identificadorProducto}`), this)
        return
      }

      this.cantidad = Number(cantidad)
      this.producto = productoToOrderProduct(product, this.cantidad)
      this.imagen = this.producto.thumbnail
    }
  }

  get orderProduct(): OrderProduct | undefined {
    return this.orden?.product ?? this.producto
  }

  get priceAndQuantityData(): string {
    return `Precio unitario ${this.orderProduct?.precioFormateado} - Cantidad ${this.orderProduct?.quantity}`
  }

  get totalPrice(): string {
    if (!this.orderProduct) return ''

    return `$ ${(this.orderProduct.price * this.orderProduct.quantity).toFixed(2)}`
  }

  get title(): string | undefined {
    return this.orden?.product.title ?? this.producto?.title
  }

  get shouldBeEnabled(): boolean {
    return this.orden === undefined
  }

  get buttonShouldBeEnabled(): boolean {
    return this.orden?.status !== Status.CONFIRMED && this.orden?.status !== Status.CANCELED
  }

  
async guardarPedido(): Promise<void> {
  const cliente = this.formulario.guardarDatos()
  if (!cliente) return

  const producto = this.orden?.product ?? this.producto
  if (!producto) return

  try {
    const pedido = {
      id: this.orden?.id ?? null,
      cliente: cliente.fullName,
      email: cliente.email,
      phone: cliente.phone,
      direccion: cliente.address,
      localidad: cliente.locality,
      producto: producto.title,
      idProducto: producto.id,
      estado: this.orden ? 'CONFIRMED' : 'PENDING',
      cantidad: producto.quantity,
    }

    if (this.orden) {
      await orderService.actualizarOrder(this.orden.id, pedido)

      this.mensajeExito = 'Pedido confirmado con exito!'

      setTimeout(() => {
        this.mensajeExito = ''
        router.navigateTo('/mis-pedidos')
      }, 3000)
    } else {
      await orderService.crearOrder(pedido)
      router.navigateTo('/mis-pedidos')
    }
  } catch (error) {
    handleError(error, this)
  }
}


  cancelar(): void {}
}

function formatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()

  return `${day}/${month}/${year}`
}
