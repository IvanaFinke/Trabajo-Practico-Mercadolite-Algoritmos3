package ar.edu.unsam.algo3.pedidos.dto

import ar.edu.unsam.algo3.domain.PedidoStatus
import ar.edu.unsam.algo3.pedidos.domain.Pedido

data class PedidoDTO(
    val id: Int?,
    val cliente: String,
    val email: String,
    val phone: String,
    val direccion: String,
    val localidad: String,
    val producto: String,
    val estado: PedidoStatus,
    val cantidad: Int,
    val idProducto: Int = 0,
)

fun PedidoDTO.toDomain(): Pedido =
    Pedido(
        cliente,
        email,
        phone,
        direccion,
        localidad,
        producto,
        estado,
        cantidad,
        idProducto,
    ).also { pedido ->
        pedido.idRepo = id ?: 0
    }

fun Pedido.toDTO() = PedidoDTO(
            id = this.idRepo,
            cliente = this.cliente,
            email = this.email,
            phone = this.phone,
            direccion = this.direccion,
            localidad = this.localidad,
            producto = this.producto,
            estado = this.estado,
            cantidad = this.cantidad,
            idProducto = this.idProducto,
        )