import { describe, expect, it } from 'vitest'
import { DeliverMethod } from './order'
import { orderForm } from './orderForm'

describe('orderForm', () => {
    describe('nombre y apellido', () => {
        it('acepta un nombre y apellido', () => {
            const form = new orderForm()
            form.fullname = 'Juan Perez'

            form.validarDatos()

            expect(form.hasErrors('nombreApellido')).toBe(false)
        })

        it('rechaza un nombre vacío', () => {
            const form = new orderForm()

            form.validarDatos()

            expect(form.hasErrors('nombreApellido')).toBe(true)
        })

        it('rechaza solamente un nombre', () => {
            const form = new orderForm()
            form.fullname = 'Juan'

            form.validarDatos()

            expect(form.hasErrors('nombreApellido')).toBe(true)
        })
    })

    describe('email', () => {
        it('acepta un email válido', () => {
            const form = new orderForm()
            form.email = 'juan@gmail.com'

            form.validarDatos()

            expect(form.hasErrors('email')).toBe(false)
        })

        it('rechaza un email inválido', () => {
            const form = new orderForm()
            form.email = 'juan@gmail'

            form.validarDatos()

            expect(form.hasErrors('email')).toBe(true)
        })
    })

    describe('teléfono', () => {
        it('acepta números, espacios y guiones', () => {
            const form = new orderForm()
            form.phone = '11 1234-5678'

            form.validarDatos()

            expect(form.hasErrors('telefono')).toBe(false)
        })

        it('rechaza letras', () => {
            const form = new orderForm()
            form.phone = '11ABC5678'

            form.validarDatos()

            expect(form.hasErrors('telefono')).toBe(true)
        })
    })

    describe('localidad', () => {
        it('acepta una localidad válida', () => {
            const form = new orderForm()
            form.locality = 'Merlo'

            form.validarDatos()

            expect(form.hasErrors('localidad')).toBe(false)
        })

        it('rechaza una localidad con números', () => {
            const form = new orderForm()
            form.locality = 'Merlo123'

            form.validarDatos()

            expect(form.hasErrors('localidad')).toBe(true)
        })
    })

    describe('dirección', () => {
        it('acepta una dirección con número', () => {
            const form = new orderForm()
            form.address = 'Av. Rivadavia 1234'

            form.validarDatos()

            expect(form.hasErrors('direccion')).toBe(false)
        })

        it('rechaza una dirección sin número', () => {
            const form = new orderForm()
            form.address = 'Av. Rivadavia'

            form.validarDatos()

            expect(form.hasErrors('direccion')).toBe(true)
        })
    })

    describe('método de entrega', () => {
        it('rechaza un método de entrega vacío', () => {
            const form = new orderForm()

            form.validarDatos()

            expect(form.hasErrors('metodoEntrega')).toBe(true)
        })

        it('acepta un método de entrega', () => {
            const form = new orderForm()
            form.deliverMethod = DeliverMethod.HOME_DELIVERY

            form.validarDatos()

            expect(form.hasErrors('metodoEntrega')).toBe(false)
        })
    })

    describe('guardarDatos', () => {
        it('no guarda los datos si el formulario es inválido', () => {
            const form = new orderForm()

            const resultado = form.guardarDatos()

            expect(resultado).toBeUndefined()
            expect(form.errors.length).toBeGreaterThan(0)
        })

        it('crea los datos del cliente si el formulario es válido', () => {
            const form = new orderForm()

            form.fullname = 'Juan Perez'
            form.email = 'juan@gmail.com'
            form.phone = '1122334455'
            form.locality = 'Merlo'
            form.address = 'Calle 123'
            form.deliverMethod = DeliverMethod.HOME_DELIVERY

            const resultado = form.guardarDatos()

            expect(resultado).toBeDefined()
            expect(resultado?.fullName).toBe('Juan Perez')
            expect(resultado?.email).toBe('juan@gmail.com')
            expect(resultado?.phone).toBe('1122334455')
            expect(resultado?.locality).toBe('Merlo')
            expect(resultado?.address).toBe('Calle 123')
            expect(resultado?.deliverMethod).toBe(DeliverMethod.HOME_DELIVERY)
        })
    })
})