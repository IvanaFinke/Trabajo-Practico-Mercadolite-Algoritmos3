package ar.edu.unsam.algo3.pedidos.domain

import ar.edu.unsam.algo3.domain.PedidoStatus
import ar.edu.unsam.algo3.errors.BusinessException
import ar.edu.unsam.algo3.repository.Entity

class Pedido(
    val cliente: String,
    val email: String,
    val phone: String,
    val direccion: String,
    val localidad: String,
    val producto: String,
    val estado: PedidoStatus,
    val cantidad: Int,
    val idProducto: Int = 0
) : Entity() {
    override var idRepo: Int = 0

fun validar() {
    if (cliente.isBlank()) {
        throw BusinessException("Debe ingresar un cliente")
    }
    if (email.isBlank() || !email.matches(Regex("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$"))) {
        throw BusinessException("Debe ingresar un email válido")
    }
    if (phone.isBlank()) {
        throw BusinessException("Debe ingresar un teléfono")
    }
    if (direccion.isBlank()) {
        throw BusinessException("Debe ingresar una dirección")
    }
    if (localidad.isBlank()) {
        throw BusinessException("Debe ingresar una localidad")
    }
    if (producto.isBlank()) {
        throw BusinessException("Debe ingresar un producto")
    }
    if (cantidad <= 0) {
        throw BusinessException("La cantidad debe ser mayor a cero")
    }
}

    fun esEnviable(): Boolean {
        return estado === PedidoStatus.CONFIRMED
    }

    fun numeroSeguimiento () : String{
        return "AR-${this.idRepo}"
    }
}
