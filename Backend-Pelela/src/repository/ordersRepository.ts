import type { Order, Status } from '../domain/order'

const orders: Order[] = []

export const ordersRepository = {
    getAll: (keywords: string = ''): Order[] => {
        const texto = keywords.trim().toLowerCase()

        if (!texto) return [...orders]

        return orders.filter((order) => {
            const cliente = order.datosDelCliente
            const producto = order.product

            return (
                cliente.fullName.toLowerCase().includes(texto) ||
                cliente.email.toLowerCase().includes(texto) ||
                cliente.locality.toLowerCase().includes(texto) ||
                producto.title.toLowerCase().includes(texto)
            )
        })
    },

    getById: (id: number): Order | undefined => orders.find((producto) => producto.id === id),

    insert: (order: Order): void => {
        orders.push(order)
    },

    update: (id: number, status: Status): void => {
        const order = orders.find((order) => order.id === id)
        if (order) order.status = status
    },

    length: (): number => Number(orders.length),
}
