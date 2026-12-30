export class HttpError extends Error {
    readonly user: boolean

    constructor(mensaje: string, options: { cause?: unknown; user: boolean }) {
        super(mensaje)
        if (options.cause !== undefined) {
            Object.defineProperty(this, 'cause', {
                value: options.cause,
                configurable: true,
                writable: true,
            })
        }
        this.user = options.user
    }
}
