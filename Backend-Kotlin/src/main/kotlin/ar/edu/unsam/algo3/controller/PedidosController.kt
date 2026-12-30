package ar.edu.unsam.algo3.pedidos

import ar.edu.unsam.algo3.PaginaElemento
import ar.edu.unsam.algo3.Paginado
import ar.edu.unsam.algo3.errors.BadRequestException
import ar.edu.unsam.algo3.pedidos.dto.PedidoDTO
import ar.edu.unsam.algo3.pedidos.dto.toDTO
import ar.edu.unsam.algo3.pedidos.dto.toDomain
import org.springframework.web.bind.annotation.*

@RestController
@CrossOrigin(origins = ["http://localhost:5173", "http://localhost:5174"])
@RequestMapping("/pedidos")
class PedidosController(private val pedidosService: PedidosService) {

    fun validatePositiveInteger(numero: Int) {
        if (numero < 1){
            throw BadRequestException("<$numero> inválido: debe ser un entero positivo")
        }
    }

    @GetMapping
    fun findPending(@RequestParam(defaultValue = "") estado: String, @RequestParam(required = false) clientName: String?, @RequestParam(defaultValue = "1") pagina : Int, @RequestParam(defaultValue = "10") limite : Int): PaginaElemento<PedidoDTO> {
        validatePositiveInteger(pagina)
        validatePositiveInteger(limite)
        val resultado = pedidosService.find(estado, clientName, Paginado(pagina,limite))
        return PaginaElemento(
            page = resultado.page,
            hasMore = resultado.hasMore,
            data = resultado.data.map{ it.toDTO() }
        )
    }

    @PostMapping
    fun create(@RequestBody dto: PedidoDTO): PedidoDTO =
        pedidosService.create(dto.toDomain()).toDTO()

    @GetMapping("/{id}")
    fun getById(@PathVariable id: Int): PedidoDTO =
        pedidosService.getById(id).toDTO()

    @PutMapping("/{id}")
    fun update(@PathVariable id: Int, @RequestBody dto: PedidoDTO): PedidoDTO =
        pedidosService.update(id, dto.toDomain()).toDTO()
}