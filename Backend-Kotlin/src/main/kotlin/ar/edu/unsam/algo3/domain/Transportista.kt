package ar.edu.unsam.algo3.domain
import ar.edu.unsam.algo3.errors.BusinessException
import ar.edu.unsam.algo3.repository.Entity

class Transportista(
    var nombre: String = "",
    var telefono: String = "",
    var cobertura: String = "",
    private var activo: Boolean = true,
) : Entity() {

    fun estaActivo() = activo
    fun validar() {
        if (nombre.isBlank()) {
            throw BusinessException("Debe ingresar nombre")
        }
        if (!Regex("^[0-9-]+$").matches(telefono)) {
            throw BusinessException("El teléfono solo puede tener números y guiones")
        }
        if (telefono.count { it.isDigit() } < 8) {
            throw BusinessException("El teléfono debe tener al menos 8 números")
        }
        if (cobertura.isBlank()) {
            throw BusinessException("Debe ingresar cobertura")
        }
    }
}