import type { RouteDefinition } from 'pelelajs'
import { Catalogo } from './src/catalogo'
import { Detalle } from './src/detalle'
import { HacerPedido } from './src/hacer-pedido'
import { Login } from './src/login'
import { MainLayout } from './src/main-layout'
import { NotFound } from './src/not-found'
import { Orders } from './src/orders'

export const routes: RouteDefinition[] = [
  {
    layout: MainLayout,
    path: '/',
    children: [
      { path: 'catalogo', component: Catalogo },
      { path: '/detalle/:identificador', component: Detalle },
      { path: '/pedido/:identificador', component: HacerPedido },
      { path: '/pedido/:identificadorProducto/:cantidad', component: HacerPedido },
      { path: '/mis-pedidos', component: Orders },
    ],
  },
  { path: '/', component: Login },
  { path: '*', component: NotFound },
]
