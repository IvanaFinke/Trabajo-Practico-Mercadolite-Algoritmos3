import axios from 'axios'
import { PaginaElementoJSON } from '~/models/paginado'
import { Pedido, type PedidoJSON } from '~/models/pedidos'
import { REST_SERVER_URL } from '~/utils/constants'

const URL_PEDIDOS = `${REST_SERVER_URL}/pedidos`

class PedidosService {
  async obtenerPedidos(estado?: string, clientName?: string, pagina: number = 1) {
    const clientNameFilter = clientName?.trim()
    const response = await axios.get<PaginaElementoJSON<PedidoJSON>>(URL_PEDIDOS, {
      params: { estado, clientName: clientNameFilter, pagina, limite: 10 }
    })

    return {
      ...response.data,
      data: response.data.data.map((pedidoJSON) => Pedido.fromJson(pedidoJSON))
    }
  }

  async obtenerPedido(id: number) {   
    const response = await axios.get<PedidoJSON>(`${URL_PEDIDOS}/${id}`)
    return Pedido.fromJson(response.data)
  }
  async crearPedido(pedido: Pedido): Promise<void> {
    await axios.post(URL_PEDIDOS, pedido)
  }

  actualizarPedido = async (pedido: Pedido) => {
    await axios.put(`${URL_PEDIDOS}/${pedido.id}`, pedido.toJSON())
  }
}

export const pedidosService: PedidosService = new PedidosService()
