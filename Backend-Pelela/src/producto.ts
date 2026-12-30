/*modelo de dominio de una reseña*/
export class Resenia {
  constructor(
    public puntaje: number,
    public comentario: string,
    public fecha: string,
    public autor: string,
  ) {}

  get inicial(): string {
    return this.autor.charAt(0).toUpperCase()
  }
}

/*modelo de dominio de producto*/
export class Producto {
  constructor(
    public id: number,
    public nombre: string,
    public descripcion: string,
    public categoria: string,
    public precio: number,
    public rating: number,
    public stock: number,
    public resenias: Resenia[],
    public imagenes: string[],
    public sku: string,
    public cantidadMinima: number,
    public descuentoPorcentaje: number,
  ) {}

  get sinStock(): boolean {
    return this.stock <= 0
  }
  get hayStock(): boolean {
    return this.stock > 0
  }

  get cantidadResenias(): number {
    return this.resenias.length
  }

  get cantidadReseniasTexto(): string {
    return `${this.cantidadResenias} reseñas`
  }

  get precioAnterior(): number {
    return this.precio / (1 - this.descuentoPorcentaje / 100)
  }
  get precioFormateado(): string {
    return `$${this.precio.toFixed(2)}`
  }

  get descuentoFormateado(): string {
    return `-${Math.round(this.descuentoPorcentaje)}%`
  }

  get precioAnteriorFormateado(): string {
    return `$${this.precioAnterior.toFixed(2)}`
  }

  get ratingFormateado(): string {
    return this.rating.toFixed(1)
  }
  get imagen(): string {
    return this.imagenes[0]
  }
  get botonSinStock(): string {
    if (this.sinStock || this.cantidadMinima > this.stock) {
      return 'Sin stock'
    }
    return 'Hacer pedido'
  }

  puedeRestar(cantidad: number): boolean {
    return cantidad > this.cantidadMinima
  }

  puedeAgregar(cantidad: number): boolean {
    return cantidad < this.stock
  }

  puedePedir(cantidad: number): boolean {
    return this.hayStock && cantidad >= this.cantidadMinima && cantidad <= this.stock
  }
}
