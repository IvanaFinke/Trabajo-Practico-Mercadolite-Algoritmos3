import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { BrowserRouter } from 'react-router-dom'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { Transportista } from '~/models/transportista'
import {
  eliminarTransportista,
  getTransportistas,
} from '~/services/transportista-service'
import { showToast } from '~/utils/useToast'
import { TransportistasComponent } from './transportistas'

vi.mock('~/services/transportista-service', () => ({
  getTransportistas: vi.fn(),
  eliminarTransportista: vi.fn(),
}))

vi.mock('~/utils/useToast', () => ({
  showToast: vi.fn(),
}))

const andreani = new Transportista(
  'Andreani',
  '0810-122-1112',
  'Nacional',
  true,
  1
)
const urbano = new Transportista('Urbano', '011-4000-1000', 'AMBA', true, 4)

const renderizarPantalla = () =>
  render(
    <BrowserRouter>
      <TransportistasComponent />
    </BrowserRouter>
  )

describe('Pantalla de transportistas', () => {
  beforeEach(() => {
    vi.mocked(getTransportistas).mockReset()
    vi.mocked(eliminarTransportista).mockReset()
    vi.mocked(showToast).mockReset()
    vi.mocked(getTransportistas).mockResolvedValue({
      page: 1,
      hasMore: false,
      data: [andreani, urbano],
    })
  })

  test('al eliminar un transportista libre, desaparece de la lista y se avisa bien', async () => {
    vi.mocked(eliminarTransportista).mockResolvedValue()
    renderizarPantalla()
    await screen.findByText('Urbano')

    await userEvent.click(screen.getByTestId('eliminar-4'))

    expect(eliminarTransportista).toHaveBeenCalledWith(4)
    await waitFor(() => {
      expect(screen.queryByText('Urbano')).toBeNull()
    })
    expect(showToast).toHaveBeenCalledWith(
      'Transportista eliminado correctamente',
      'success'
    )
  })

  test('si el back no deja eliminarlo, sigue en la lista y se muestra error', async () => {
    const respuestaDelBack = {
      status: 400,
      data: {
        message: 'No se puede eliminar un transportista asignado a un envio',
      },
    } as AxiosResponse
    vi.mocked(eliminarTransportista).mockRejectedValue(
      new AxiosError(
        'Request failed with status code 400',
        '400',
        undefined,
        undefined,
        respuestaDelBack
      )
    )
    renderizarPantalla()
    await screen.findByText('Andreani')

    await userEvent.click(screen.getByTestId('eliminar-1'))

    await waitFor(() => {
      expect(showToast).toHaveBeenCalledWith(
        'No se puede eliminar un transportista asignado a un envio',
        'error'
      )
    })
    expect(screen.getByText('Andreani')).toBeTruthy()
  })
})