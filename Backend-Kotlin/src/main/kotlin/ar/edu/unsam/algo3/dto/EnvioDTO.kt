package ar.edu.unsam.algo3.dto

import ar.edu.unsam.algo3.domain.Envio
import ar.edu.unsam.algo3.domain.Estado
import ar.edu.unsam.algo3.domain.Transportista
import ar.edu.unsam.algo3.pedidos.domain.Pedido
import ar.edu.unsam.algo3.pedidos.dto.PedidoDTO
import ar.edu.unsam.algo3.pedidos.dto.toDTO
import ar.edu.unsam.algo3.pedidos.dto.toDomain
import ar.edu.unsam.algo3.repository.Entity
import java.time.LocalDate
import java.util.Date

data class EnvioDTO(
    val id: Int?,
    var transportista: TransportistaDTO,
    var fechaEntrega: LocalDate = LocalDate.now(),
    var pedido: PedidoDTO,
    var estado: Estado,
){}

fun EnvioDTO.toDomain(): Envio =
    Envio(transportista, fechaEntrega, pedido)


fun Envio.toDTO() = EnvioDTO(
    id = this.idRepo,
    transportista = this.transportista,
    fechaEntrega = this.fechaEntrega,
    pedido = this.pedido,
    estado = this.estadoActual()
)