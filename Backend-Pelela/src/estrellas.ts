export class Estrellas {
  mostrarPuntaje?: boolean
  rating!: number

  get escribeEstrellas(): string {
    const llenas = Math.round(this.rating)
    return '★'.repeat(llenas) + '☆'.repeat(5 - llenas)
  }
}
