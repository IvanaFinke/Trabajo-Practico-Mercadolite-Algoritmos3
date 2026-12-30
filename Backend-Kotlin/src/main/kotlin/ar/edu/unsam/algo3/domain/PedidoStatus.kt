package ar.edu.unsam.algo3.domain

import kotlin.String

enum class PedidoStatus(val titulo : String) {
    CANCELED ("Cancelado"),
    PENDING ("Pendiente"),
    CONFIRMED ("Confirmado"),
    DELIVERED ("Entregado")
}