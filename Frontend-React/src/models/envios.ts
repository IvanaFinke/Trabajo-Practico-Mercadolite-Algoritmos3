import { Pedido, PedidoJSON } from './pedidos'
import { Transportista, TransportistaJSON } from './transportista'

export type ValidationError = {
    field: string
    message: string
}

export const obtenerErrorPorCampo = (
    errores: ValidationError[],
    campo: string,
): string | undefined => errores.find((error) => error.field === campo)?.message

export type EnvioJSON = {
    id?: number
    transportista?: TransportistaJSON
    fechaEntrega: string
    pedido?: PedidoJSON
    estado?: EstadoJSON
}

export class Envio {
    createdAt?: string
    updatedAt?: string
    constructor(
        public id?: number,
        public transportista?: Transportista,
        public fechaEntrega: string = '',
        public pedido?: Pedido,
        public estado?: Estado,
    ) {}

    entregar(): void {
        this.estado = Estado.ENTREGADO
    }

    estaEntregado(): boolean {
        return this.estado === Estado.ENTREGADO
    }

    validar(): ValidationError[] {
        const errores: ValidationError[] = []

        if (!this.pedido?.getNumeroSeguimiento().trim()) {
            errores.push({
                field: 'numeroSeguimiento',
                message: 'Ingresá un número de seguimiento',
            })
        }

        if (!this.pedido?.cliente.trim()) {
            errores.push({
                field: 'cliente',
                message: 'Ingresá el nombre del cliente',
            })
        }

        if (!this.pedido?.direccion.trim()) {
            errores.push({
                field: 'direccion',
                message: 'Ingresá una dirección',
            })
        }

        if (!this.pedido?.localidad.trim()) {
            errores.push({
                field: 'localidad',
                message: 'Ingresá una localidad',
            })
        }

        if (!this.pedido?.producto.trim()) {
            errores.push({
                field: 'producto',
                message: 'Ingresá un producto',
            })
        }

        if (!this.transportista?.nombre.trim()) {
            errores.push({
                field: 'transportista',
                message: 'Seleccioná un transportista',
            })
        }

        if (!this.fechaEntrega) {
            errores.push({
                field: 'fechaEntrega',
                message: 'Seleccioná una fecha de entrega',
            })
        } else {
            const fechaSeleccionada = new Date(`${this.fechaEntrega}T00:00:00`)
            const hoy = new Date()
            hoy.setHours(0, 0, 0, 0)

            if (
                Number.isNaN(fechaSeleccionada.getTime()) ||
                fechaSeleccionada <= hoy
            ) {
                errores.push({
                    field: 'fechaEntrega',
                    message: 'Elegí una fecha futura',
                })
            }
        }

        return errores
    }

    static fromJson(envioJSON: EnvioJSON): Envio {
        const estados: Record<EstadoJSON, Estado> = {
            EN_CAMINO: Estado.EN_CAMINO,
            DEMORADO: Estado.DEMORADO,
            ENTREGADO: Estado.ENTREGADO,
        }

        const transportista = envioJSON.transportista
            ? Transportista.fromJson(envioJSON.transportista)
            : undefined

        const pedido = envioJSON.pedido
            ? Pedido.fromJson(envioJSON.pedido)
            : undefined

        return new Envio(
            envioJSON.id,
            transportista,
            envioJSON.fechaEntrega.slice(0, 10),
            pedido,
            envioJSON.estado ? estados[envioJSON.estado] : undefined,
        )
    }

    toJSON(): EnvioJSON {
        const estados: Record<Estado, EstadoJSON> = {
            [Estado.EN_CAMINO]: 'EN_CAMINO',
            [Estado.DEMORADO]: 'DEMORADO',
            [Estado.ENTREGADO]: 'ENTREGADO',
        }

        return {
            ...(this.id ? { id: this.id } : {}),
            transportista: this.transportista
                ? this.transportista.toJSON()
                : undefined,
            fechaEntrega: this.fechaEntrega,
            pedido: this.pedido ? this.pedido.toJSON() : undefined,
            estado: this.estado ? estados[this.estado] : undefined,
        }
    }
}

export type EstadoJSON = 'EN_CAMINO' | 'DEMORADO' | 'ENTREGADO'

export enum Estado {
    EN_CAMINO = 'En camino',
    DEMORADO = 'Demorado',
    ENTREGADO = 'Entregado',
}
