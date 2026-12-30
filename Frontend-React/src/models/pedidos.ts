export type PedidoJSON = {
    id?: number
    cliente: string
    email: string
    phone: string
    direccion: string
    localidad: string
    producto: string
    estado?: PedidoStatus
    cantidad?: number
    idProducto?: number  
}

export enum PedidoStatus {
    CANCELED = 'Cancelado',
    PENDING = 'Pendiente',
    CONFIRMED = 'Confirmado',
    DELIVERED = 'Entregado',
}

export class Pedido {
    constructor(
        public id?: number,
        public cliente: string = '',
        public email: string = '',
        public phone: string = '',
        public direccion: string = '',
        public localidad: string = '',
        public producto: string = '',
        public estado?: PedidoStatus,
        public cantidad?: number,
        public idProducto?: number,
    ) { }

    static fromJson(pedidoJSON: PedidoJSON): Pedido {
        return new Pedido(
            pedidoJSON.id,
            pedidoJSON.cliente,
            pedidoJSON.email,
            pedidoJSON.phone,
            pedidoJSON.direccion,
            pedidoJSON.localidad,
            pedidoJSON.producto,
            pedidoJSON.estado,
            pedidoJSON.cantidad,
            pedidoJSON.idProducto,
        )
    }

    toJSON(): PedidoJSON {
        return {
            ...(this.id != null ? { id: this.id } : {}),
            cliente: this.cliente,
            email: this.email,
            phone: this.phone,
            direccion: this.direccion,
            localidad: this.localidad,
            producto: this.producto,
            estado: this.estado,
            cantidad: this.cantidad,
            idProducto: this.idProducto,
        }
    }

    getNumeroSeguimiento(): string {
        return `AR-${this?.id}`
    }

    getDestino(): string {
        return `${this.localidad} - ${this.direccion}`
    }
}
