package ar.edu.unsam.algo3.controller
import ar.edu.unsam.algo3.domain.Envio
import ar.edu.unsam.algo3.PaginaElemento
import ar.edu.unsam.algo3.domain.Estado
import ar.edu.unsam.algo3.repository.EnvioRepository
import ar.edu.unsam.algo3.service.EnvioService
import io.kotest.assertions.throwables.shouldThrow
import io.kotest.core.spec.style.FunSpec
import io.kotest.matchers.shouldBe
import io.mockk.every
import io.mockk.mockk
import io.mockk.verify

class DashboardTest : FunSpec({
    test("se obtiene correctamente la información del dashboard") {

        // Arrange
        val envioRepository : EnvioRepository= mockk()

        every {
            envioRepository.countContenido(any())
        } answers {
            when (firstArg<String>()) {
                "Confirmado" -> 6
                Estado.EN_CAMINO.titulo -> 8
                Estado.ENTREGADO.titulo -> 3
                Estado.DEMORADO.titulo -> 2
                else -> 0
            }
        }

        every {
            envioRepository.getAll(any(), any(), any(), any())
        } returns PaginaElemento(
            page = 1,
            hasMore = false,
            data = emptyList<Envio>()
        )

        val envioService = EnvioService(envioRepository)
        val dashboardController = DashboardController(envioService)

        // Act
        val resultado = dashboardController.getDashboard()

        // Assert
        resultado.estados shouldBe mapOf(
            "Pendientes de envío" to 6,
            "En camino" to 8,
            "Entregado" to 3,
            "Demorado" to 2
        )

        resultado.proximasEntregas shouldBe emptyList()
        resultado.enviosDemorados shouldBe emptyList()

        verify(exactly = 4) {
            envioRepository.countContenido(any())
        }

        verify(exactly = 2) {
            envioRepository.getAll(any(), any(), any(), any())
        }
    }

    test("se propaga una excepción cuando falla la consulta al repository") {

        // Arrange
        val envioRepository : EnvioRepository= mockk()

        every {
            envioRepository.countContenido(any())
        } throws IllegalStateException("Error al consultar los envíos")

        val envioService = EnvioService(envioRepository)
        val dashboardController = DashboardController(envioService)

        // Act & Assert
        val excepcion = shouldThrow<IllegalStateException> {
            dashboardController.getDashboard()
        }

        excepcion.message shouldBe "Error al consultar los envíos"

        verify(exactly = 1) {
            envioRepository.countContenido("Confirmado")
        }

        verify(exactly = 0) {
            envioRepository.getAll(any(), any(), any(), any())
        }
    }
})