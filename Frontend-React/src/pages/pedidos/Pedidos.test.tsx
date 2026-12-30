import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { Pedido, PedidoStatus } from '~/models/pedidos'
import { pedidosService } from '~/services/pedidosService'
import { getTransportistas } from '~/services/transportista-service'
import PedidosPage from '~/pages/pedidos/Pedidos'
import { showToast } from '~/utils/useToast'

vi.mock('~/services/pedidosService', () => ({
    pedidosService: {
        obtenerPedidos: vi.fn(),
    },
}))

vi.mock('~/services/transportista-service', () => ({
    getTransportistas: vi.fn(),
}))

vi.mock('~/utils/useToast', () => ({
    showToast: vi.fn(),
}))

const pedidoJuan = new Pedido(
    1,
    'Juan Perez',
    'juan@gmail.com',
    '1123456789',
    'Belgrano 123',
    'San Miguel',
    'Notebook',
    PedidoStatus.CONFIRMED,
    2,
    1,
)

const pedidoMaria = new Pedido(
    2,
    'Maria Lopez',
    'maria@gmail.com',
    '1198765432',
    'Mitre 456',
    'Moreno',
    'Celular',
    PedidoStatus.CONFIRMED,
    1,
    2,
)

const renderizarPantalla = () =>
    render(
        <BrowserRouter>
            <PedidosPage />
        </BrowserRouter>,
    )

describe('Pantalla de pedidos', () => {
    beforeEach(() => {
        vi.mocked(pedidosService.obtenerPedidos).mockReset()
        vi.mocked(getTransportistas).mockReset()

        vi.mocked(pedidosService.obtenerPedidos).mockResolvedValue({
            page: 1,
            hasMore: false,
            data: [pedidoJuan, pedidoMaria],
        })

        vi.mocked(getTransportistas).mockResolvedValue({
            page: 1,
            hasMore: false,
            data: [],
        })
    })

    test('al cargar la pantalla se muestran los pedidos confirmados', async () => {
        renderizarPantalla()

        expect(pedidosService.obtenerPedidos).toHaveBeenCalledWith(
            PedidoStatus.CONFIRMED,
            '',
            1,
        )

        expect(await screen.findByText('Juan Perez')).toBeTruthy()
        expect(await screen.findByText('Juan Perez')).toBeTruthy()
    })

    test('si falla la carga se muestra el mensaje de error', async () => {
        vi.mocked(pedidosService.obtenerPedidos).mockRejectedValue(
            new Error('Error al obtener los pedidos'),
        )

        renderizarPantalla()

        await waitFor(() => {
            expect(showToast).toHaveBeenCalledWith(
                'Error al obtener los pedidos',
                'error',
            )
        })
    })
})
