export class HttpError extends Error {
  readonly user: boolean

  constructor(mensaje: string, options: { cause?: unknown; user: boolean }) {
    super(mensaje, { cause: options.cause })
    this.user = options.user
  }
}
