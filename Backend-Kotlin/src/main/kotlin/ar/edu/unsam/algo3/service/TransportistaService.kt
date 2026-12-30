package ar.edu.unsam.algo3.service

import ar.edu.unsam.algo3.PaginaElemento
import ar.edu.unsam.algo3.Paginado
import ar.edu.unsam.algo3.domain.Transportista
import ar.edu.unsam.algo3.errors.BusinessException
import ar.edu.unsam.algo3.errors.NotFoundException
import ar.edu.unsam.algo3.pedidos.PedidosRepository
import ar.edu.unsam.algo3.repository.EnvioRepository
import ar.edu.unsam.algo3.repository.TransportistaRepository
import org.springframework.stereotype.Service

@Service
class TransportistaService(
    val transportistaRepository: TransportistaRepository,
    val envioRepository: EnvioRepository,
) {
    fun getAll(filtro: String = "", paginado: Paginado, ordenar: Boolean = true): PaginaElemento<Transportista> {
        return transportistaRepository.getAll("",filtro, paginado,ordenar)
    }

    fun getById(id: Int): Transportista =
        transportistaRepository.searchById(id)
            ?: throw NotFoundException("No se encontró el transportista de id <$id>")

    fun create(transportista: Transportista): Transportista {
        transportista.validar()
        return transportistaRepository.create(transportista)
    }

    fun update(id: Int, transportista: Transportista): Transportista {
        getById(id)
        transportista.idRepo = id
        transportista.validar()
        return transportistaRepository.update(transportista)
    }

    fun delete(id: Int) {
        val transportista = getById(id)
        if (envioRepository.tieneTransportista(transportista.nombre)) {
            throw BusinessException("No se puede eliminar un transportista asignado a un envío")
        }
        transportistaRepository.delete(transportista)
    }
}