
package ar.edu.unsam.algo3.controller

import ar.edu.unsam.algo3.domain.PedidoStatus
import ar.edu.unsam.algo3.errors.BusinessException
import ar.edu.unsam.algo3.pedidos.PedidosRepository
import ar.edu.unsam.algo3.pedidos.domain.Pedido
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.DisplayName
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc
import org.springframework.test.web.servlet.MockMvc
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.*

@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("Dado un controller de pedidos")
class PedidosTest(@Autowired val mockMvc: MockMvc) {

    companion object {
        const val ID_INEXISTENTE = 99999
    }

    @Autowired
    lateinit var pedidosRepository: PedidosRepository

    lateinit var pedido: Pedido

    @BeforeEach
    fun init() {
        pedido = pedidosRepository.create(
            Pedido(
                cliente = "Juan Perez",
                email = "juan@gmail.com",
                phone = "1123456789",
                direccion = "Av. Siempre Viva 123",
                localidad = "San Miguel",
                producto = "Notebook",
                estado = PedidoStatus.CONFIRMED,
                cantidad = 2,
                idProducto = 1
            )
        )
    }

    @Test
    fun `se puede obtener un pedido por su id`() {
        mockMvc
            .perform(
                MockMvcRequestBuilders.get("/pedidos/${pedido.idRepo}")
            )
            .andExpect(status().isOk)
            .andExpect(content().contentType("application/json"))
            .andExpect(jsonPath("$.id").value(pedido.idRepo))
            .andExpect(jsonPath("$.cliente").value("Juan Perez"))
            .andExpect(jsonPath("$.email").value("juan@gmail.com"))
            .andExpect(jsonPath("$.producto").value("Notebook"))
            .andExpect(jsonPath("$.cantidad").value(2))
    }

    @Test
    fun `si se pide un pedido con un id que no existe se produce un error`() {
        mockMvc
            .perform(
                MockMvcRequestBuilders.get("/pedidos/$ID_INEXISTENTE")
            )
            .andExpect(status().isNotFound)
    }


    @Test
    fun `un pedido sin cliente no es valido`() {
        val pedido = Pedido(
            cliente = "",
            email = "juan@gmail.com",
            phone = "1123456789",
            direccion = "Av. Siempre Viva 123",
            localidad = "San Miguel",
            producto = "Notebook",
            estado = PedidoStatus.CONFIRMED,
            cantidad = 2
        )

        assertThrows<BusinessException> {
            pedido.validar()
        }
    }

    @Test
    fun `un pedido con cantidad cero no es valido`() {
        val pedido = Pedido(
            cliente = "Juan Perez",
            email = "juan@gmail.com",
            phone = "1123456789",
            direccion = "Av. Siempre Viva 123",
            localidad = "San Miguel",
            producto = "Notebook",
            estado = PedidoStatus.CONFIRMED,
            cantidad = 0
        )

        assertThrows<BusinessException> {
            pedido.validar()
        }
    }


}
