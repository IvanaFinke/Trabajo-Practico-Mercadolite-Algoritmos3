package ar.edu.unsam.algo3.repository
import ar.edu.unsam.algo3.PaginaElemento
import ar.edu.unsam.algo3.Paginado
import java.time.LocalDateTime
import java.util.concurrent.atomic.AtomicInteger

//identificador que deben cumplir los objetos de dominio para poder
//crear repos a partir de estos
interface Identificador {
    var idRepo: Int
}
abstract class Entity : Identificador {
    override var idRepo: Int = 0
    var createdAt: LocalDateTime? = null
    var updatedAt: LocalDateTime? = null
}

abstract class RepositorioGenerico<T : Entity> {
    private var contenido = mutableListOf<T>()
    private val ultimoId = AtomicInteger(1)
    private val lock = Any()

    //para la barra de busqueda: elemento a a comparar y la busqueda
    abstract fun elementosAEncontrar(elem: T, busqueda: String): Boolean

    fun buscarObjetivo(objetivo: String): List<T>{
        return contenido.filter { elementosAEncontrar(it,objetivo) }
    }

    abstract fun ordenar(contenido : List<T>) : List<T>

    fun getAll(estado : String = "", filtro: String = "", paginado: Paginado,parametroOrdenar : Boolean = true): PaginaElemento<T> = synchronized(lock) {
        var resultados : List<T> = contenido.toList()
        //primero filtrar
        if(estado.isNotBlank()){
            resultados = resultados.filter{ elementosAEncontrar(it,estado) }
        }
        if (filtro.isNotBlank()) {
            resultados = resultados.filter{ elementosAEncontrar(it,filtro) }
        }
        //luego ordenar
        if(parametroOrdenar) {
            resultados = ordenar(resultados)
        }
        //luego paginar
        val skip = (paginado.pagina - 1) * paginado.limite
        val dataConExtra = resultados.drop(skip).take(paginado.limite + 1)
        val hasMore = dataConExtra.size > paginado.limite
        val data = dataConExtra.take(paginado.limite)
        //luego retornar pagina actual, si queda contenido restante para mostrar en mas paginas y luego la info de esa pagina
        PaginaElemento(page = paginado.pagina,hasMore = hasMore,data = data)
    }

    fun countContenido(objetivo : String) : Int = synchronized(lock){
        return buscarObjetivo(objetivo).size
    }

    fun existe(condicion: (T) -> Boolean): Boolean = synchronized(lock) {
        contenido.any(condicion)
    }

    fun searchById(id : Int) : T? = synchronized(lock) {
        val encontrado =  contenido.find{it.idRepo == id}
        return encontrado
    }

    fun create(nuevo: T): T = synchronized(lock) {
        nuevo.idRepo = ultimoId.getAndIncrement()
        nuevo.createdAt = LocalDateTime.now()
        nuevo.updatedAt = LocalDateTime.now()
        contenido.add(nuevo)
        nuevo
    }


    fun update(modificar: T): T = synchronized(lock) {
        val indice = contenido.indexOfFirst { it.idRepo == modificar.idRepo }
        modificar.createdAt = contenido[indice].createdAt
        modificar.updatedAt = LocalDateTime.now()
        contenido[indice] = modificar
        modificar
    }

    fun delete(eliminar : T) : T = synchronized(lock){
        val indice = contenido.indexOfFirst { it.idRepo == eliminar.idRepo }
        contenido.removeAt(indice)
        return eliminar
    }
}