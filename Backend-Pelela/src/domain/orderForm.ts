import type { ValidationMessage } from '../validation-message'
import { ClientData, type DeliverMethod } from './order'

export class orderForm {
    fullname?: string
    email?: string
    phone?: string
    locality?: string
    address?: string
    deliverMethod?: DeliverMethod

    errors: ValidationMessage[] = []

    hasErrors(field: string): boolean {
        return this.errors.some((_) => _.field === field)
    }

    errorsFrom(field: string): string {
        return this.errors
            .filter((_) => _.field === field)
            .map((_) => _.message)
            .join('. ')
    }

    get claseNombreApellido(): string {
        return this.hasErrors('nombreApellido') ? 'input-error' : ''
    }

    get claseEmail(): string {
        return this.hasErrors('email') ? 'input-error' : ''
    }

    get claseTelefono(): string {
        return this.hasErrors('telefono') ? 'input-error' : ''
    }

    get claseLocalidad(): string {
        return this.hasErrors('localidad') ? 'input-error' : ''
    }

    get claseDireccion(): string {
        return this.hasErrors('direccion') ? 'input-error' : ''
    }

    get claseMetodoEntrega(): string {
        return this.hasErrors('metodoEntrega') ? 'input-error' : ''
    }

    addError(field: string, message: string): void {
        this.errors.push({ field, message })
    }

    validarDatos(): void {
        this.errors = []

        if (!this.fullname?.trim()) {
            this.addError('nombreApellido', 'Debe ingresar un nombre y apellido')
        } else {
            const partes = this.fullname.trim().split(/\s+/)

            if (partes.length < 2) {
                this.addError('nombreApellido', 'Debe ingresar nombre y apellido')
            }
        }

        if (!this.email?.trim()) {
            this.addError('email', 'Debe ingresar un email')
        } else {
            const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

            if (!emailValido.test(this.email)) {
                this.addError('email', 'El email no es válido')
            }
        }

        if (!this.phone) {
            this.addError('telefono', 'Debe ingresar un teléfono')
        } else if (!/^[0-9\s-]+$/.test(this.phone)) {
            this.addError('telefono', 'El teléfono solo puede contener números, espacios y guiones')
        }

        if (!this.locality) {
            this.addError('localidad', 'Debe ingresar una localidad')
        } else if (/\d/.test(this.locality)) {
            this.addError('localidad', 'La localidad no puede contener números')
        }

        if (!this.address) {
            this.addError('direccion', 'Debe ingresar una dirección')
        } else if (!/\d/.test(this.address)) {
            this.addError('direccion', 'La dirección debe incluir un número')
        }

        if (this.deliverMethod === undefined) {
            this.addError('metodoEntrega', 'Debe ingresar un metodo de entrega')
        }
    }

    guardarDatos(): ClientData | undefined {
        this.validarDatos()
        if (this.errors.length > 0) return

        const datos = new ClientData(
            this.fullname!,
            this.email!,
            this.phone!,
            this.locality!,
            this.address!,
            this.deliverMethod!,
        )

        return datos
    }
}
