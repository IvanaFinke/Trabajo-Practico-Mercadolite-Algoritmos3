package ar.edu.unsam.algo3.bootstrap
import ar.edu.unsam.algo3.domain.Transportista
import ar.edu.unsam.algo3.repository.TransportistaRepository
import org.springframework.beans.factory.InitializingBean
import org.springframework.stereotype.Component

@Component
class TransportistasBootstrap(
    val transportistaRepository: TransportistaRepository,
) : InitializingBean {

    override fun afterPropertiesSet() {
        listOf(
            Transportista("Andreani", "0810-122-1112", "Nacional"),
            Transportista("OCA", "0810-999-6222", "Nacional"),
            Transportista("Correo Argentino", "0800-267-7267", "Nacional"),
            Transportista("Urbano", "011-4000-1000", "AMBA"),
            Transportista("Pepito del sur", "0810-222-2789", "Patagonia", activo = false),
        ).forEach { transportistaRepository.create(it) }
    }
}