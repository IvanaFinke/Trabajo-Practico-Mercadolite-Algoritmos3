export type ValidationError = {
  field: string
  message: string
}

export const obtenerErrorPorCampo = (
  errores: ValidationError[],
  campo: string
): string | undefined => errores.find((error) => error.field === campo)?.message

export type TransportistaJSON = {
  id?: number
  nombre: string
  telefono: string
  cobertura: string
  activo: boolean
  createdAt?: string   
  updatedAt?: string
}

export class Transportista {
  createdAt?: string
  updatedAt?: string
  constructor(
    public nombre = '',
    public telefono = '',
    public cobertura = '',
    private activo = true,
    public id?: number
  ) {}

  estaActivo() {
    return this.activo
  }

  activar() {
    this.activo = true
  }

  desactivar() {
    this.activo = false
  }

  validar(): ValidationError[] {
    const errores: ValidationError[] = []
    if (this.nombre.trim() === '') {
      errores.push({ field: 'nombre', message: 'Debe ingresar nombre' })
    }
    if (!/^[0-9-]+$/.test(this.telefono)) {
      errores.push({
        field: 'telefono',
        message: 'El teléfono solo puede tener números y guiones',
      })
    } else if (this.telefono.replace(/-/g, '').length < 8) {
      errores.push({
        field: 'telefono',
        message: 'El teléfono debe tener al menos 8 números',
      })
    }
    if (this.cobertura.trim() === '') {
      errores.push({ field: 'cobertura', message: 'Debe ingresar cobertura' })
    }
    return errores
  }

  static fromJson(transportistaJSON: TransportistaJSON): Transportista {
    return Object.assign(new Transportista(), transportistaJSON)
  }

  toJSON(): TransportistaJSON {
    return {
      ...(this.id ? { id: this.id } : {}),
      nombre: this.nombre,
      telefono: this.telefono,
      cobertura: this.cobertura,
      activo: this.activo,
    }
  }
}