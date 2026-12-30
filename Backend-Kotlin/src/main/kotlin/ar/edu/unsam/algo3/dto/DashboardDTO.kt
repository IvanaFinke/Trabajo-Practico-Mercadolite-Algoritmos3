
package ar.edu.unsam.algo3.dto

import ar.edu.unsam.algo3.domain.Envio
import ar.edu.unsam.algo3.pedidos.dto.toDomain

data class ProximaEntregasDTO(
    var numeroSeguimiento: String,
    var cliente: String,
    var destino: String,
    var fechaEntrega: String
)

data class EnvioDemoradoDTO(
    var numeroSeguimiento: String,
    var cliente: String,
    var destino: String,
    var diasDemorado: Int
)

data class DashboardDTO(
    var estados: Map<String, Int>,
    var proximasEntregas: List<ProximaEntregasDTO>,
    var enviosDemorados: List<EnvioDemoradoDTO>
)

fun Envio.toEnvioDemoradoDTO() = EnvioDemoradoDTO(
    numeroSeguimiento = "AR-${this.idRepo}",
    cliente = pedido.cliente,
    destino = pedido.direccion,
    diasDemorado = this.diasDemorado()
)

fun Envio.toProximaEntregaDTO() = ProximaEntregasDTO(
    numeroSeguimiento = "AR-${this.idRepo}",
    cliente = pedido.cliente,
    destino = pedido.direccion,
    fechaEntrega = this.fechaEntrega.toString()
)
