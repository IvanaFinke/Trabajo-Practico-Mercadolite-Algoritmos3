
package ar.edu.unsam.algo3.controller

import ar.edu.unsam.algo3.Paginado
import ar.edu.unsam.algo3.domain.Estado
import ar.edu.unsam.algo3.dto.*
import ar.edu.unsam.algo3.errors.BadRequestException
import ar.edu.unsam.algo3.service.EnvioService
import org.springframework.web.bind.annotation.CrossOrigin
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.RestController

@RestController
@CrossOrigin(origins = ["http://localhost:5173", "http://localhost:5174"])
@RequestMapping("/dashboard")
class DashboardController(
    val envioService: EnvioService
) {
    fun validatePositiveInteger(numero: Int) {
        if (numero < 1){
            throw BadRequestException("<$numero> inválido: debe ser un entero positivo")
        }
    }

    @GetMapping
    fun getDashboard(): DashboardDTO {
        val estados = envioService.getEstados()
        val proximasEntregas = envioService.getAll(Estado.EN_CAMINO.titulo, "",Paginado(1,4)).data.map { it.toProximaEntregaDTO() }
        val demorados = envioService.getAll(Estado.DEMORADO.titulo, "",Paginado(1,4)).data.map { it.toEnvioDemoradoDTO() }

        return DashboardDTO(
            estados = estados,
            proximasEntregas = proximasEntregas,
            enviosDemorados = demorados
        )
    }
}
