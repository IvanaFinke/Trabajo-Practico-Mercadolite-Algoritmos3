package ar.edu.unsam.algo3.pedidos

import ar.edu.unsam.algo3.PaginaElemento
import ar.edu.unsam.algo3.Paginado
import ar.edu.unsam.algo3.domain.Envio
import ar.edu.unsam.algo3.errors.NotFoundException
import ar.edu.unsam.algo3.erros.ExcepcionIndiceEnvio
import ar.edu.unsam.algo3.pedidos.domain.Pedido
import org.springframework.stereotype.Service

@Service
class PedidosService(
    val pedidosRepository: PedidosRepository
) {

    fun find(estado : String, clientName: String? = null,paginado : Paginado): PaginaElemento<Pedido> {
        return pedidosRepository.getAll(estado,clientName.orEmpty(),paginado)
    }

    fun getById(id: Int): Pedido =
        pedidosRepository.searchById(id)
            ?: throw NotFoundException("No se encontro el pedido <$id>")

    fun create(pedido: Pedido): Pedido {
        pedido.validar()
        return pedidosRepository.create(pedido)
    }

    fun update(id: Int, pedido: Pedido): Pedido {
        getById(id)
        pedido.idRepo = id
        pedido.validar()
        return pedidosRepository.update(pedido)
    }

}