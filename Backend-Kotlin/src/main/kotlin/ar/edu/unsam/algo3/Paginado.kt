package ar.edu.unsam.algo3
import ar.edu.unsam.algo3.repository.Entity

data class Paginado(val pagina: Int, val limite: Int)
data class PaginaElemento<T>(val page: Int, val hasMore: Boolean, val data: List<T>)