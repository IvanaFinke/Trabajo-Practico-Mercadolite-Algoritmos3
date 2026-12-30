package ar.edu.unsam.algo3.repository
import ar.edu.unsam.algo3.domain.Envio
import ar.edu.unsam.algo3.pedidos.dto.toDomain
import org.springframework.stereotype.Repository

@Repository
class EnvioRepository : RepositorioGenerico<Envio>() {
    override fun elementosAEncontrar(elem : Envio, busqueda : String) : Boolean {
        return elem.pedido.cliente.contains(busqueda, ignoreCase = true) ||
                elem.pedido.toDomain().numeroSeguimiento().contains(busqueda, ignoreCase = true) ||
                elem.estadoActual().titulo.contains(busqueda, ignoreCase = true) ||
                elem.pedido.estado.titulo.contains(busqueda, ignoreCase = true)
    }

    override fun ordenar(contenido : List<Envio>): List<Envio> {
        return contenido.sortedBy { it.fechaEntrega }
    }

    fun tieneTransportista(nombre: String): Boolean =
        existe { it.transportista.nombre == nombre }
}