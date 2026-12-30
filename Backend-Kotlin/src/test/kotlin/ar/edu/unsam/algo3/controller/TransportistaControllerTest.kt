package ar.edu.unsam.algo3.controller

import ar.edu.unsam.algo3.domain.Transportista
import ar.edu.unsam.algo3.repository.TransportistaRepository
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.DisplayName
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc
import org.springframework.http.MediaType
import org.springframework.test.web.servlet.MockMvc
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.*

@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("Dado un controller de transportistas")
class TransportistaControllerTest(@Autowired val mockMvc: MockMvc) {

    companion object {
        const val ID_INEXISTENTE = 99999
    }
    @Autowired
    lateinit var transportistaRepository: TransportistaRepository

    lateinit var transportista: Transportista

    @BeforeEach
    fun init() {
        transportista = transportistaRepository.create(
            Transportista("Transportes Test", "011-1234-5678", "AMBA")
        )
    }

    // region GET /transportistas/{id}
    @Test
    fun `se puede obtener un transportista por su id`() {
        mockMvc
            .perform(MockMvcRequestBuilders.get("/transportistas/${transportista.idRepo}"))
            .andExpect(status().isOk)
            .andExpect(content().contentType("application/json"))
            .andExpect(jsonPath("$.id").value(transportista.idRepo))
            .andExpect(jsonPath("$.nombre").value("Transportes Test"))
    }

    @Test
    fun `si se pide un transportista con un id que no existe se produce un error`() {
        mockMvc
            .perform(MockMvcRequestBuilders.get("/transportistas/$ID_INEXISTENTE"))
            .andExpect(status().isNotFound)
    }
    // endregion

    // region PUT /transportistas/{id}
    @Test
    fun `actualizar un transportista con datos validos lo actualiza correctamente`() {
        val transportistaValido = """
            {
                "nombre": "Transportes Actualizado",
                "telefono": "011-8765-4321",
                "cobertura": "Nacional",
                "activo": false
            }
        """.trimIndent()

        mockMvc
            .perform(
                MockMvcRequestBuilders
                    .put("/transportistas/${transportista.idRepo}")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(transportistaValido)
            )
            .andExpect(status().isOk)
            .andExpect(jsonPath("$.id").value(transportista.idRepo))
            .andExpect(jsonPath("$.nombre").value("Transportes Actualizado"))
            .andExpect(jsonPath("$.activo").value(false))
    }

    @Test
    fun `si se intenta actualizar un transportista sin nombre, el sistema rechaza la operacion`() {
        val transportistaSinNombre = """
            {
                "nombre": "",
                "telefono": "011-8765-4321",
                "cobertura": "Nacional",
                "activo": true
            }
        """.trimIndent()

        val errorMessage = mockMvc
            .perform(
                MockMvcRequestBuilders
                    .put("/transportistas/${transportista.idRepo}")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(transportistaSinNombre)
            )
            .andExpect(status().isBadRequest)
            .andReturn().resolvedException?.message

        assertEquals("Debe ingresar nombre", errorMessage)
    }
    // endregion

    @Test
    fun `No se puede eliminar un transportista asignado a un envio`() {
        val asignado = transportistaRepository.create(
            Transportista("Andreani", "0810-122-1112", "Nacional")
        )

        val errorMessage = mockMvc
            .perform(MockMvcRequestBuilders.delete("/transportistas/${asignado.idRepo}"))
            .andExpect(status().isBadRequest)
            .andReturn().resolvedException?.message

        assertEquals("No se puede eliminar un transportista asignado a un envío", errorMessage)
    }
}