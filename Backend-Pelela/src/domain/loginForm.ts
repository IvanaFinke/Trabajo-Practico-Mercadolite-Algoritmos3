import type { ValidationMessage } from '../validation-message'

export class LoginForm {
  username?: string
  errors: ValidationMessage[] = []

  addError(field: string, message: string): void {
    this.errors.push({ field, message })
  }

  hasErrors(field: string): boolean {
    return this.errors.some((error) => error.field === field)
  }

  errorsFrom(field: string): string {
    return this.errors
      .filter((error) => error.field === field)
      .map((error) => error.message)
      .join('. ')
  }

  get claseUsername(): string {
    return this.hasErrors('username') ? 'input-error' : ''
  }

  validar(): void {
    this.errors = []

    if (!this.username?.trim()) {
      this.addError('username', 'Debe ingresar un nombre de usuario válido')
      return
    }
  }
}
