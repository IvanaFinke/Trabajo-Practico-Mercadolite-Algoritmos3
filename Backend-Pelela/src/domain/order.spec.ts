import { describe, expect, it } from 'vitest'
import { ClientData, DeliverMethod, Order, Status } from './order'
import { OrderProduct } from '../services/domain/orderProduct'

const producto = new OrderProduct(
    1,
    'Helado',
    1000,
    2,
    2000,
    10,
    1800,
    'imagen.jpg',
)

const cliente = new ClientData(
    'Juan Perez',
    'juan@gmail.com',
    '1122334455',
    'Merlo',
    'Calle 123',
    DeliverMethod.HOME_DELIVERY,
)

describe('Order', () => {
    it('confirma un pedido pendiente', () => {
        const order = new Order(
            1,
            producto,
            Status.PENDING,
            '29/09/2026',
            cliente,
        )

        order.confirmar()

        expect(order.status).toBe(Status.CONFIRMED)
    })

    it('cancela un pedido pendiente', () => {
        const order = new Order(
            1,
            producto,
            Status.PENDING,
            '29/09/2026',
            cliente,
        )

        order.cancelar()

        expect(order.status).toBe(Status.CANCELED)
    })

    it('no cancela un pedido confirmado', () => {
        const order = new Order(
            1,
            producto,
            Status.CONFIRMED,
            '29/09/2026',
            cliente,
        )

        order.cancelar()

        expect(order.status).toBe(Status.CONFIRMED)
    })

    it('no confirma un pedido cancelado', () => {
        const order = new Order(
            1,
            producto,
            Status.CANCELED,
            '29/09/2026',
            cliente,
        )

        order.confirmar()

        expect(order.status).toBe(Status.CANCELED)
    })

    it('calcula el total formateado', () => {
        const order = new Order(
            1,
            producto,
            Status.PENDING,
            '29/09/2026',
            cliente,
        )

        expect(order.totalFormateado).toBe('$2000.00')
    })
})