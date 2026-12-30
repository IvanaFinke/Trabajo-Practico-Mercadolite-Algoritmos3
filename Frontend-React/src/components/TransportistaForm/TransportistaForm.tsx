import { Button, Divider, MenuItem, TextField } from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card } from '~/components/Card/Card'
import {
  obtenerErrorPorCampo,
  Transportista,
  type ValidationError,
} from '~/models/transportista'
import {
  actualizarTransportista,
  crearTransportista,
  getTransportista,
} from '~/services/transportista-service'
import { useOnInit } from '~/utils/hooks'
import './TransportistaForm.css'
import { getMensajeError } from '~/utils/error-handling'
import { showToast } from '~/utils/useToast'    

type CampoDeTexto = 'nombre' | 'telefono' | 'cobertura'

export const TransportistaForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [transportista, setTransportista] = useState(new Transportista())
  const [erroresValidacion, setErroresValidacion] = useState<
    ValidationError[]
  >([])

  const esEdicion = id !== undefined

  useOnInit(async () => {
    if (!esEdicion) {
      return
    }
    try {
      setTransportista(await getTransportista(Number(id)))
    } catch (e) {
      showToast(getMensajeError(e), 'error')
    }
  })

  const generarNuevoTransportista = (transportista: Transportista) => {
    setTransportista(Object.assign(new Transportista(), transportista))
  }

  const actualizar = (campo: CampoDeTexto, valor: string) => {
    transportista[campo] = valor
    generarNuevoTransportista(transportista)
  }

  const cambiarEstado = (estado: string) => {
    if (estado === 'activo') {
      transportista.activar()
    } else {
      transportista.desactivar()
    }
    generarNuevoTransportista(transportista)
  }

  const guardar = async () => {
    const errores = transportista.validar()
    setErroresValidacion(errores)
    if (errores.length > 0) {
      return
    }
    try {
      if (esEdicion) {
        await actualizarTransportista(transportista)
      } else {
        await crearTransportista(transportista)
      }
      showToast('Transportista guardado correctamente', 'success')
      volver()
    } catch (e) {
      showToast(getMensajeError(e), 'error')
    }
  }

  const volver = () => {
    navigate(-1)
  }

  const errorDe = (campo: string) =>
    obtenerErrorPorCampo(erroresValidacion, campo)

  return (
    <div className="main">
      <Button className="boton-volver" onClick={volver}>
        <span aria-hidden="true">←</span>
        Volver a transportistas
      </Button>
      <h1 className="titulo">
        {esEdicion ? 'Editar transportista' : 'Nuevo transportista'}
      </h1>
      <Card className="formulario">
        <TextField
          label="Nombre"
          size="small"
          placeholder="Nombre del transportista"
          value={transportista.nombre}
          onChange={(event) => actualizar('nombre', event.target.value)}
          error={!!errorDe('nombre')}
          helperText={errorDe('nombre')}
        />
        <TextField
          label="Teléfono"
          size="small"
          placeholder="0810-000-0000"
          value={transportista.telefono}
          onChange={(event) => actualizar('telefono', event.target.value)}
          error={!!errorDe('telefono')}
          helperText={errorDe('telefono')}
        />
        <TextField
          label="Cobertura"
          size="small"
          placeholder="Ej: Nacional, AMBA..."
          value={transportista.cobertura}
          onChange={(event) => actualizar('cobertura', event.target.value)}
          error={!!errorDe('cobertura')}
          helperText={errorDe('cobertura')}
        />
        <TextField
          label="Estado"
          select
          size="small"
          value={transportista.estaActivo() ? 'activo' : 'inactivo'}
          onChange={(event) => cambiarEstado(event.target.value)}
        >
          <MenuItem value="activo">Activo</MenuItem>
          <MenuItem value="inactivo">Inactivo</MenuItem>
        </TextField>
        <Divider />
        <div className="acciones">
          <Button
            variant="outlined"
            className="boton-cancelar"
            onClick={volver}
          >
            Cancelar
          </Button>
          <Button variant="contained" onClick={guardar}>
            Guardar
          </Button>
        </div>
      </Card>
    </div>
  )
}