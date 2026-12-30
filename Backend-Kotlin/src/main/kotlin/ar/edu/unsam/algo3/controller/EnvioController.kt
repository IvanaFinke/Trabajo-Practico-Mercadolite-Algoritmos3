package ar.edu.unsam.algo3.controller
import ar.edu.unsam.algo3.PaginaElemento
import ar.edu.unsam.algo3.Paginado
import ar.edu.unsam.algo3.domain.Estado
import ar.edu.unsam.algo3.dto.EnvioDTO
import ar.edu.unsam.algo3.dto.TransportistaDTO
import ar.edu.unsam.algo3.dto.toDTO
import ar.edu.unsam.algo3.dto.toDomain
import ar.edu.unsam.algo3.errors.BadRequestException
import org.springframework.web.bind.annotation.CrossOrigin
import org.springframework.web.bind.annotation.DeleteMapping
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.PutMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.RestController
import ar.edu.unsam.algo3.service.EnvioService

@RestController
@CrossOrigin(origins = ["http://localhost:5173", "http://localhost:5174"])
@RequestMapping("/envios")
class EnvioController(
    val envioService: EnvioService,
) {
    fun validatePositiveInteger(numero: Int) {
        if (numero < 1){
            throw BadRequestException("<$numero> inválido: debe ser un entero positivo")
        }
    }

    @GetMapping()
    fun getAll(@RequestParam(defaultValue = "") estado : String = "", @RequestParam(defaultValue = "") busqueda : String,@RequestParam(defaultValue = "1") pagina : Int, @RequestParam(defaultValue = "10") limite : Int): PaginaElemento<EnvioDTO>{
        validatePositiveInteger(pagina)
        validatePositiveInteger(limite)
        val resultado = envioService.getAll(estado,busqueda, Paginado(pagina,limite))

        return PaginaElemento(
            page = resultado.page,
            hasMore = resultado.hasMore,
            data = resultado.data.map { it.toDTO() }
        )
    }

    @GetMapping("/{id}")
    fun getById(@PathVariable id: Int): EnvioDTO {
        val envio = envioService.getById(id)
        return envio.toDTO()
    }

    @PostMapping
    fun create(@RequestBody dto: EnvioDTO): EnvioDTO{
        val envio = dto.toDomain()
        envio.preparar()
        envioService.create(envio)
        return envio.toDTO()
    }

    @PutMapping("/{id}")
    fun update(@PathVariable id: Int, @RequestBody dto: EnvioDTO): EnvioDTO =
        envioService.update(id, dto.toDomain()).toDTO()

    @PutMapping("/{id}/entregar")
    fun entregar(@PathVariable id: Int): EnvioDTO =
        envioService.entregar(id).toDTO()

    @DeleteMapping("/{id}")
    fun delete(@PathVariable id: Int) : EnvioDTO{
        val eliminar = envioService.delete(id)
        return eliminar.toDTO()
    }
}