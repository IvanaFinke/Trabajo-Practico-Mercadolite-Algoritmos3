
package ar.edu.unsam.algo3.domain

import ar.edu.unsam.algo3.config.ConfiguracionTiempo
import ar.edu.unsam.algo3.dto.TransportistaDTO
import ar.edu.unsam.algo3.errors.BadRequestException
import ar.edu.unsam.algo3.errors.BusinessException
import ar.edu.unsam.algo3.pedidos.domain.Pedido
import ar.edu.unsam.algo3.pedidos.dto.PedidoDTO
import ar.edu.unsam.algo3.pedidos.dto.toDomain
import ar.edu.unsam.algo3.repository.Entity
import java.time.LocalDate
import java.util.Date

class Envio(
    var transportista: TransportistaDTO,
    var fechaEntrega: LocalDate = LocalDate.now(),
    var pedido: PedidoDTO
) : Entity() {

    private var estado: Estado? = null
    private var fechaEntregaEfectiva: Date? = null

    fun preparar() {
        validarPedido()
        validarFechaEntrega()
        validarFechaEntregaEfectiva()
        this.estado = Estado.EN_CAMINO
    }

    private fun validarPedido() {
        if (!pedido.toDomain().esEnviable()) {
            throw BusinessException("No se puede crear un envio si el pedido no esta confirmado")
        }
    }

    private fun validarFechaEntrega() {
        val fechaActual = LocalDate.now(
            ConfiguracionTiempo.ZONA_HORARIA
        )

        if (fechaEntrega.isBefore(fechaActual)) {
            throw BadRequestException("La fecha de entrega debe ser posterior a la actual")
        }
    }

    private fun validarFechaEntregaEfectiva() {
        if (fechaEntregaEfectiva != null) {
            throw BadRequestException("No se puede crear un envio ya entregado")
        }
    }

    fun estadoActual(): Estado {
        val estadoGuardado = estado ?: throw BusinessException("El envío todavía no fue preparado")

        if (estadoGuardado == Estado.EN_CAMINO && esDemorado()) {
            return Estado.DEMORADO
        }

        return estadoGuardado
    }

    fun entregar() {
        if (estadoActual() == Estado.ENTREGADO) {
            throw BusinessException("El envío ya fue entregado")
        }

        fechaEntregaEfectiva = Date()
        estado = Estado.ENTREGADO
    }

    fun esDemorado(): Boolean {
        val hoy = LocalDate.now(ConfiguracionTiempo.ZONA_HORARIA)

        return (estado == Estado.EN_CAMINO && fechaEntrega.isBefore(hoy)) ||
                estado == Estado.DEMORADO
    }

    fun prepararParaBootstrap() {
        validarPedido()
        validarFechaEntregaEfectiva()
        estado = Estado.EN_CAMINO
    }

    fun diasDemorado(): Int {
        val hoy = LocalDate.now(ConfiguracionTiempo.ZONA_HORARIA)

        if (!esDemorado()) return 0

        return java.time.temporal.ChronoUnit.DAYS.between(
            fechaEntrega,hoy).toInt()
    }
}

enum class Estado(val titulo : String) {
    EN_CAMINO ("En camino"),
    ENTREGADO("Entregado"),
    DEMORADO("Demorado"),

}
