import { router } from 'pelelajs'

const CATALOGO = '/catalogo'
const MIS_PEDIDOS = '/mis-pedidos'

export class HeaderMercadoLite {
  get rutaActual(): string {
    return window.location.pathname
  }

  get enCatalogo(): boolean {
    return this.rutaActual === CATALOGO
  }

  get enMisPedidos(): boolean {
    return this.rutaActual === MIS_PEDIDOS
  }

  get claseCatalogo(): string {
    return this.enCatalogo ? 'boton-seleccionado' : ''
  }

  get claseMisPedidos(): string {
    return this.enMisPedidos ? 'boton-seleccionado' : ''
  }

  irACatalogo(): void {
    if (this.enCatalogo) return
    router.navigateTo(CATALOGO)
  }

  irAMisPedidos(): void {
    if (this.enMisPedidos) return
    router.navigateTo(MIS_PEDIDOS)
  }

  salir(): void {
    router.navigateTo('/')
  }
}
