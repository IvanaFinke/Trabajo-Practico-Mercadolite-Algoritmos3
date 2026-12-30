package ar.edu.unsam.algo3.pedidos

import ar.edu.unsam.algo3.pedidos.domain.Pedido
import ar.edu.unsam.algo3.pedidos.dto.toDomain
import ar.edu.unsam.algo3.repository.RepositorioGenerico
import org.springframework.stereotype.Repository

@Repository
class PedidosRepository : RepositorioGenerico<Pedido>() {
    override fun elementosAEncontrar(elem : Pedido, busqueda : String) : Boolean {
        return elem.cliente.contains(busqueda, ignoreCase = true) ||
                elem.numeroSeguimiento().contains(busqueda, ignoreCase = true) ||
                elem.estado.titulo.contains(busqueda, ignoreCase = true)
    }
    override fun ordenar(contenido : List<Pedido>): List<Pedido> {
        return contenido
    }
}