export function handleError(error: unknown, viewModel: { mensajeError: string }): void {
  console.error(error)
  viewModel.mensajeError = (error as Error).message
  setTimeout(() => {
    viewModel.mensajeError = ''
  }, 5000)
}
