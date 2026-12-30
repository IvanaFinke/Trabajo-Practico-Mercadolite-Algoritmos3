
package ar.edu.unsam.algo3.bootstrap

import ar.edu.unsam.algo3.Paginado
import ar.edu.unsam.algo3.domain.*
import ar.edu.unsam.algo3.domain.PedidoStatus
import ar.edu.unsam.algo3.pedidos.domain.Pedido
import ar.edu.unsam.algo3.pedidos.PedidosRepository
import ar.edu.unsam.algo3.repository.TransportistaRepository
import ar.edu.unsam.algo3.repository.EnvioRepository
import ar.edu.unsam.algo3.config.ConfiguracionTiempo
import ar.edu.unsam.algo3.dto.toDTO
import ar.edu.unsam.algo3.pedidos.dto.toDTO
import org.springframework.beans.factory.InitializingBean
import org.springframework.context.annotation.DependsOn
import org.springframework.stereotype.Component
import java.time.LocalDate
import java.time.ZoneId
import java.util.Date

@Component
@DependsOn("transportistasBootstrap")
class EnvioBootstrap(
    private val pedidosRepository: PedidosRepository,
    private val transportistaRepository: TransportistaRepository,
    private val envioRepository: EnvioRepository
) : InitializingBean {

    override fun afterPropertiesSet() {

        val transportistas = listOf("Andreani", "OCA", "Correo Argentino").map { nombre ->
            transportistaRepository.getAll("", nombre, Paginado(1, 1)).data.first()
        }

        val pedidos = listOf(
            Pedido("Juan Pérez", "juan@gmail.com", "1123456789", "Av. San Martín 123", "CABA", "Auriculares inalámbricos", PedidoStatus.CONFIRMED, 2, 11),
            Pedido("María González", "maria@gmail.com", "1134567890", "Calle 50 456", "La Plata", "Cafetera express", PedidoStatus.CONFIRMED, 1, 12),
            Pedido("Lucas Fernández", "lucas@gmail.com", "1145678901", "Av. Colón 789", "Córdoba", "Zapatillas running", PedidoStatus.CONFIRMED, 1, 13),
            Pedido("Sofía Rodríguez", "sofia@gmail.com", "1156789012", "San Luis 321", "Rosario", "Monitor 27 pulgadas", PedidoStatus.CONFIRMED, 1, 14),
            Pedido("Martín López", "martin@gmail.com", "1167890123", "Belgrano 654", "Mar del Plata", "Set de mate", PedidoStatus.CONFIRMED, 3, 15),
            Pedido("Valentina Díaz", "valentina@gmail.com", "1178901234", "San Martín 789", "Mendoza", "Teclado mecánico", PedidoStatus.CONFIRMED, 1, 16),
            Pedido("Tomás Martínez", "tomas@gmail.com", "1189012345", "Rivadavia 456", "San Miguel de Tucumán", "Mouse inalámbrico", PedidoStatus.CONFIRMED, 2, 17),
            Pedido("Camila Romero", "camila@gmail.com", "1190123456", "Belgrano 123", "Salta", "Notebook Lenovo", PedidoStatus.CONFIRMED, 1, 18),
            Pedido("Nicolás Torres", "nicolas@gmail.com", "1101234567", "San Martín 234", "Santa Fe", "Parlante Bluetooth", PedidoStatus.CONFIRMED, 1, 19),
            Pedido("Julieta Álvarez", "julieta@gmail.com", "1112345678", "Moreno 567", "Bahía Blanca", "Smartwatch", PedidoStatus.CONFIRMED, 2, 20),
            Pedido("Santiago Ruiz", "santiago@gmail.com", "1123456780", "Mitre 890", "Neuquén", "Tablet Samsung", PedidoStatus.CONFIRMED, 1, 21),
            Pedido("Florencia Castro", "florencia@gmail.com", "1134567891", "Urquiza 123", "Paraná", "Mouse gamer", PedidoStatus.CONFIRMED, 1, 22),
            Pedido("Mateo Silva", "mateo@gmail.com", "1145678902", "Sarmiento 456", "San Juan", "Impresora multifunción", PedidoStatus.CONFIRMED, 1, 23),
            Pedido("Agustina Benítez", "agustina@gmail.com", "1156789013", "Junín 789", "Posadas", "Silla ergonómica", PedidoStatus.CONFIRMED, 1, 24),
            Pedido("Franco Molina", "franco@gmail.com", "1167890124", "Moreno 321", "San Carlos de Bariloche", "Disco SSD 1TB", PedidoStatus.CONFIRMED, 2, 25),
            Pedido("Miriam Fernández", "miriam@gmail.com", "1178901235", "Belgrano 987", "San Luis", "Cámara web HD", PedidoStatus.CONFIRMED, 1, 26),
            Pedido("Misha Gutiérrez", "misha@gmail.com", "1189012346", "Entre Ríos 654", "Entre Ríos", "Joystick inalámbrico", PedidoStatus.CONFIRMED, 1, 27),
            Pedido("Camila Acosta", "camila.acosta@gmail.com", "1190123457", "San Martín 321", "San Carlos de Bariloche", "Micrófono USB", PedidoStatus.CONFIRMED, 1, 28),
            Pedido("Tito Pérez", "tito@gmail.com", "1101234568", "Av. Corrientes 123", "Buenos Aires", "Disco externo 2TB", PedidoStatus.CONFIRMED, 1, 29),
            Pedido("Walter Rodríguez", "walter@gmail.com", "1112345679", "Av. Rivadavia 456", "Buenos Aires", "Tablet gráfica", PedidoStatus.CONFIRMED, 1, 30),
            Pedido("Renata Barboza", "renata@gmail.com", "1123456781", "San Martín 789", "Buenos Aires", "Router WiFi", PedidoStatus.CONFIRMED, 1, 31)
        )

        pedidos.forEachIndexed { index, pedido ->

            pedidosRepository.create(pedido)

            val transportista = transportistas[index % transportistas.size]

            val fecha = LocalDate.now(ConfiguracionTiempo.ZONA_HORARIA)

            val fechaEntrega =
                if (index == 0) fecha.minusDays(1)
                else fecha.plusDays(index % 10L + 1L)

            val envio = Envio(
                transportista = transportista.toDTO(),
                fechaEntrega = fechaEntrega,
                pedido = pedido.toDTO()
            )

            if (index == 0) {
                envio.prepararParaBootstrap()
            } else {
                envio.preparar()
            }

            envioRepository.create(envio)
        }
    }
}
