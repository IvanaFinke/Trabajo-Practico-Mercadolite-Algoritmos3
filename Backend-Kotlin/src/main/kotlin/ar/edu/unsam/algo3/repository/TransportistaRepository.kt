package ar.edu.unsam.algo3.repository

import ar.edu.unsam.algo3.domain.Envio
import ar.edu.unsam.algo3.domain.Transportista
import org.springframework.stereotype.Repository

@Repository
class TransportistaRepository : RepositorioGenerico<Transportista>() {

    override fun elementosAEncontrar(elem: Transportista, busqueda: String): Boolean =
        elem.nombre.contains(busqueda, ignoreCase = true)

    override fun ordenar(contenido : List<Transportista>): List<Transportista> {
        return contenido.sortedBy { it.createdAt }
    }
}