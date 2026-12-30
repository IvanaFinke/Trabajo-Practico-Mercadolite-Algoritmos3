
package ar.edu.unsam.algo3.controller

import ar.edu.unsam.algo3.Paginado
import ar.edu.unsam.algo3.repository.EnvioRepository
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.DisplayName
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc
import org.springframework.test.web.servlet.MockMvc
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.*

@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("Dado un controller de envíos")
class EnvioControllerTest(
    @Autowired val mockMvc: MockMvc
) {

    companion object {
        const val ID_INEXISTENTE = 99999
    }

    @Autowired
    lateinit var envioRepository: EnvioRepository

    @Test
    fun `se puede entregar correctamente un envio que existe`() {

        val envio = envioRepository
            .getAll("", "", Paginado(1, 1))
            .data.first()

        mockMvc
            .perform(
                MockMvcRequestBuilders.put(
                    "/envios/${envio.idRepo}/entregar"
                )
            )
            .andExpect(status().isOk)
            .andExpect(content().contentType("application/json"))
            .andExpect(jsonPath("$.id").value(envio.idRepo))
            .andExpect(jsonPath("$.estado").value("ENTREGADO"))
    }

    @Test
    fun `no se puede entregar un envio que no existe`() {

        val resultado = mockMvc
            .perform(
                MockMvcRequestBuilders.put(
                    "/envios/$ID_INEXISTENTE/entregar"
                )
            )
            .andExpect(status().isNotFound)
            .andReturn()

        assertEquals(
            "No se encontro el envio <$ID_INEXISTENTE>",
            resultado.resolvedException?.message
        )
    }
}
