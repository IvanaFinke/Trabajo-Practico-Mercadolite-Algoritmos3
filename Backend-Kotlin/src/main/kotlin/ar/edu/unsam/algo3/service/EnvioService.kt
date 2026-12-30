package ar.edu.unsam.algo3.service
import ar.edu.unsam.algo3.PaginaElemento
import ar.edu.unsam.algo3.Paginado
import ar.edu.unsam.algo3.domain.Estado
import ar.edu.unsam.algo3.domain.Envio
import ar.edu.unsam.algo3.domain.Transportista
import ar.edu.unsam.algo3.errors.NotFoundException
import ar.edu.unsam.algo3.erros.ExcepcionIndiceEnvio
import ar.edu.unsam.algo3.pedidos.PedidosRepository
import org.springframework.stereotype.Service
import ar.edu.unsam.algo3.repository.EnvioRepository

@Service
class EnvioService(
    val envioRepository: EnvioRepository,
    val pedidoRepository: PedidosRepository
) {
    fun getAll(estado : String = "",filtro: String = "", paginado: Paginado, ordenar: Boolean = true): PaginaElemento<Envio> {
        return envioRepository.getAll(estado,filtro, paginado, ordenar)
    }

    fun getById(id: Int): Envio =
        envioRepository.searchById(id)
            ?: throw NotFoundException("No se encontro el envio <$id>")

    fun create(envio: Envio): Envio{
        return envioRepository.create(envio)
    }

    fun update(id: Int, envio: Envio): Envio {
        getById(id)
        envio.idRepo = id
        envio.preparar()
        return envioRepository.update(envio)
    }

    fun entregar(id: Int): Envio {
        val envio = getById(id)
        envio.entregar()
        return envio
    }

    fun delete(id: Int) : Envio{
        val envio = getById(id)
        envioRepository.delete(envio)
        return envio
    }

    fun getEstados(): Map<String,Int> {
        val cantPendientes = pedidoRepository.countContenido("Confirmado")
        val pendientes = mutableMapOf("Pendientes de envío" to cantPendientes)
        val estados =  Estado.entries.associate { estado -> estado.titulo to envioRepository.countContenido(estado.titulo) }
        return pendientes + estados
    }
}