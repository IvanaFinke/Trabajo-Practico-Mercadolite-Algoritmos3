package ar.edu.unsam.algo3.controller

import ar.edu.unsam.algo3.PaginaElemento
import ar.edu.unsam.algo3.Paginado
import ar.edu.unsam.algo3.dto.TransportistaDTO
import ar.edu.unsam.algo3.errors.BadRequestException
import ar.edu.unsam.algo3.service.TransportistaService
import org.springframework.web.bind.annotation.*
import ar.edu.unsam.algo3.dto.toDTO
import ar.edu.unsam.algo3.dto.toDomain

@RestController
@CrossOrigin(origins = ["http://localhost:5173", "http://localhost:5174"])
@RequestMapping("/transportistas")
class TransportistaController(
    val transportistaService: TransportistaService,
) {
    fun validatePositiveInteger(numero: Int) {
        if (numero < 1){
            throw BadRequestException("<$numero> inválido: debe ser un entero positivo")
        }
    }

    @GetMapping
    fun getAll(@RequestParam(defaultValue = "1") pagina : Int, @RequestParam(defaultValue = "10") limite : Int): PaginaElemento<TransportistaDTO>{
        validatePositiveInteger(pagina)
        validatePositiveInteger(limite)
        val resultado = transportistaService.getAll("", Paginado(pagina,limite))

        return PaginaElemento(
            page = resultado.page,
            hasMore = resultado.hasMore,
            data = resultado.data.map { it.toDTO() }
        )
    }

    @GetMapping("/{id}")
    fun getById(@PathVariable id: Int): TransportistaDTO =
        transportistaService.getById(id).toDTO()
    @PostMapping
    fun create(@RequestBody dto: TransportistaDTO): TransportistaDTO =
        transportistaService.create(dto.toDomain()).toDTO()

    @PutMapping("/{id}")
    fun update(@PathVariable id: Int, @RequestBody dto: TransportistaDTO): TransportistaDTO =
        transportistaService.update(id, dto.toDomain()).toDTO()
    @DeleteMapping("/{id}")
    fun delete(@PathVariable id: Int) {
        transportistaService.delete(id)
    }
}