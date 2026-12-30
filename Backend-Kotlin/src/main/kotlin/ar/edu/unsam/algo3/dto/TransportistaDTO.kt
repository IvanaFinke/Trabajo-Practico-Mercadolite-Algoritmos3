package ar.edu.unsam.algo3.dto

import ar.edu.unsam.algo3.domain.Transportista
import java.time.LocalDateTime

data class TransportistaDTO(
    val id: Int?,
    val nombre: String,
    val telefono: String,
    val cobertura: String,
    val activo: Boolean,
    val createdAt: LocalDateTime? = null,
    val updatedAt: LocalDateTime? = null,
)

fun TransportistaDTO.toDomain(): Transportista =
    Transportista(nombre, telefono, cobertura, activo)

fun Transportista.toDTO() = TransportistaDTO(
    id = this.idRepo,
    nombre = this.nombre,
    telefono = this.telefono,
    cobertura = this.cobertura,
    activo = this.estaActivo(),
    createdAt = this.createdAt,
    updatedAt = this.updatedAt,
)