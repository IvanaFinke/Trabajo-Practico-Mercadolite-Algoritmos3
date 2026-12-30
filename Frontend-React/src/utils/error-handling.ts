import { AxiosError } from 'axios'

export const getMensajeError = (error: unknown) => {
  if (error instanceof AxiosError) {
    const status = error.response?.status ?? 0
    const backendMessage = (
      error.response?.data as { message?: string } | undefined
    )?.message
    if (status >= 400 && status < 500) {
      return backendMessage ?? error.message//usuario
    }
    console.error(error)//yo
    return 'Hubo un error al conectarse al backend'
  }
  if (error instanceof Error) {
    console.error(error)
    return error.message
  }
  return 'Algo salio mal'
}