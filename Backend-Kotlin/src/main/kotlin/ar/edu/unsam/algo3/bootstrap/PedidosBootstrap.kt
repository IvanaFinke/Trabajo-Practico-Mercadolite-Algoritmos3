package ar.edu.unsam.algo3.bootstrap

import ar.edu.unsam.algo3.domain.PedidoStatus
import ar.edu.unsam.algo3.pedidos.domain.Pedido
import ar.edu.unsam.algo3.pedidos.PedidosRepository
import org.springframework.beans.factory.InitializingBean
import org.springframework.stereotype.Component

@Component
class PedidosBootstrap(
    private val pedidosRepository: PedidosRepository
) : InitializingBean {

    companion object {
        private const val CANTIDAD_PEDIDOS = 5
    }

    override fun afterPropertiesSet() {4
        val pedidosBase = listOf(
            Pedido(
                cliente = "Juan Pérez",
                email = "juan@gmail.com",
                phone = "1123456789",
                direccion = "Av. San Martín 123",
                localidad = "Buenos Aires",
                producto = "Auriculares inalámbricos",
                estado = PedidoStatus.CONFIRMED,
                cantidad = 2,
                idProducto = 1
            ),
            Pedido(
                cliente = "María González",
                email = "maria@gmail.com",
                phone = "1134567890",
                direccion = "Calle 50 456",
                localidad = "La Plata",
                producto = "Cafetera express",
                estado = PedidoStatus.CONFIRMED,
                cantidad = 1,
                idProducto = 2
            ),
            Pedido(
                cliente = "Lucas Fernández",
                email = "lucas@gmail.com",
                phone = "1145678901",
                direccion = "Av. Colón 789",
                localidad = "Córdoba",
                producto = "Zapatillas running",
                estado = PedidoStatus.CONFIRMED,
                cantidad = 1,
                idProducto = 3
            ),
            Pedido(
                cliente = "Sofía Rodríguez",
                email = "sofia@gmail.com",
                phone = "1156789012",
                direccion = "San Luis 321",
                localidad = "Rosario",
                producto = "Monitor 27 pulgadas",
                estado = PedidoStatus.PENDING,
                cantidad = 1,
                idProducto = 4
            ),
            Pedido(
                cliente = "Martín López",
                email = "martin@gmail.com",
                phone = "1167890123",
                direccion = "Belgrano 654",
                localidad = "Mar del Plata",
                producto = "Set de mate",
                estado = PedidoStatus.PENDING,
                cantidad = 3,
                idProducto = 5
            )
        )

        generateSequence {
            pedidosBase
        }
            .flatten()
            .take(CANTIDAD_PEDIDOS)
            .forEach { pedido ->
                pedidosRepository.create(pedido)
            }
    }
}