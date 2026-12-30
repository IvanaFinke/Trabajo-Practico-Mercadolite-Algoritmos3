import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('pelelajs', () => ({
    router: {
        navigateTo: vi.fn(),
    },
}))

import { HacerPedido } from './hacer-pedido'
import { DeliverMethod, Status } from './domain/order'
import { OrderProduct } from './services/domain/orderProduct'
import { ordersRepository } from './repository/ordersRepository'

describe('HacerPedido', () => {

    describe('shouldBeEnabled', () => {
        it('habilita los campos cuando se está creando un pedido', () => {
            const viewModel = new HacerPedido()

            expect(viewModel.shouldBeEnabled).toBe(true)
        })

        it('deshabilita los campos cuando existe un pedido', () => {
            const viewModel = new HacerPedido()

            viewModel.orden = {} as any

            expect(viewModel.shouldBeEnabled).toBe(false)
        })
    })

    describe('buttonShouldBeEnabled', () => {
        it('habilita los botones para un pedido pendiente', () => {
            const viewModel = new HacerPedido()

            viewModel.orden = {
                status: Status.PENDING,
            } as any

            expect(viewModel.buttonShouldBeEnabled).toBe(true)
        })

        it('deshabilita los botones para un pedido confirmado', () => {
            const viewModel = new HacerPedido()

            viewModel.orden = {
                status: Status.CONFIRMED,
            } as any

            expect(viewModel.buttonShouldBeEnabled).toBe(false)
        })

        it('deshabilita los botones para un pedido cancelado', () => {
            const viewModel = new HacerPedido()

            viewModel.orden = {
                status: Status.CANCELED,
            } as any

            expect(viewModel.buttonShouldBeEnabled).toBe(false)
        })
    })

    describe('guardarPedido', () => {

        it('no guarda el pedido si los datos del formulario son inválidos', () => {
            const viewModel = new HacerPedido()

            viewModel.producto = new OrderProduct(
                1,
                'Helado',
                1000,
                2,
                2000,
                0,
                2000,
                'imagen.jpg'
            )

            viewModel.guardarPedido()

            expect(viewModel.formulario.errors.length).toBeGreaterThan(0)
        })

        it('crea un pedido pendiente cuando los datos son válidos', () => {
            const viewModel = new HacerPedido()

            viewModel.producto = new OrderProduct(1, 'Helado', 1000, 2, 2000, 0, 2000, 'imagen.jpg')

            viewModel.formulario.fullname = 'Juan Perez'
            viewModel.formulario.email = 'juan@gmail.com'
            viewModel.formulario.phone = '1122334455'
            viewModel.formulario.locality = 'Merlo'
            viewModel.formulario.address = 'Calle 123'
            viewModel.formulario.deliverMethod = DeliverMethod.HOME_DELIVERY

            viewModel.guardarPedido()

            const pedidos = ordersRepository.getAll()
            expect(pedidos).toHaveLength(1)
            expect(pedidos[0].status).toBe(Status.PENDING)
            expect(pedidos[0].product.title).toBe('Helado')
            expect(pedidos[0].product.quantity).toBe(2)
            expect(pedidos[0].datosDelCliente.fullName).toBe('Juan Perez')
        })
    })
})