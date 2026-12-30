import { router } from 'pelelajs'
import { LoginForm } from './domain/loginForm'

const CATALOGO = '/catalogo'

export class Login {
  formulario = new LoginForm()

  logIn(): void {
    this.formulario.validar()

    if (this.formulario.errors.length > 0) return

    router.navigateTo(CATALOGO)
  }
}
