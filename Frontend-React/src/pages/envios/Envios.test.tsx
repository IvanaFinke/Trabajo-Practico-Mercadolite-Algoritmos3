
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { afterEach, describe, expect, test, vi } from 'vitest'

import EnviosPage from './Envios'
import { envioService } from '~/services/envios-service'
import { Envio, Estado } from '~/models/envios'
import { Pedido } from '~/models/pedidos'
import { Transportista } from '~/models/transportista'

const transportista = new Transportista(
    'Andreani',
    '0810-122-1112',
    'Nacional',
    true,
    1,
)

const pedido = new Pedido(
    15,
    'Juan Pérez',
    'juan@gmail.com',
    '1123456789',
    'Av. San Martín 123',
    'CABA',
    'Auriculares inalámbricos',
)

const envioEnCamino = new Envio(
    1,
    transportista,
    '2027-12-15',
    pedido,
    Estado.EN_CAMINO,
)

afterEach(() => {
    vi.restoreAllMocks()
})

describe('EnviosPage', () => {

    test('se muestran los envíos obtenidos del servicio', async () => {
        vi.spyOn(envioService, 'getEnvios').mockResolvedValue({
            page: 1,
            hasMore: false,
            data: [envioEnCamino],
        })

        render(
            <BrowserRouter>
                <EnviosPage />
            </BrowserRouter>
        )

        expect(await screen.findByText('Juan Pérez')).toBeTruthy()
        expect(screen.getByText('AR-15')).toBeTruthy()
        expect(screen.getByText('CABA - Av. San Martín 123')).toBeTruthy()
        expect(screen.getByText('Andreani')).toBeTruthy()
        expect(screen.getByText('En camino')).toBeTruthy()
    })

    test('al entregar un envío se actualiza su estado', async () => {
        const envioEntregado = new Envio(
            1,
            transportista,
            '2027-12-15',
            pedido,
            Estado.ENTREGADO,
        )

        vi.spyOn(envioService, 'getEnvios').mockResolvedValue({
            page: 1,
            hasMore: false,
            data: [envioEnCamino],
        })

        const entregarSpy = vi.spyOn(envioService, 'entregarEnvio')
            .mockResolvedValue(envioEntregado)

        render(
            <BrowserRouter>
                <EnviosPage />
            </BrowserRouter>
        )

        const botonEntregar = await screen.findByRole('button', {
            name: 'Entregar',
        })

        botonEntregar.click()

        await waitFor(() => {
            expect(entregarSpy).toHaveBeenCalledWith(1)
            expect(screen.getByText('Entregado')).toBeTruthy()
        })
    })
})