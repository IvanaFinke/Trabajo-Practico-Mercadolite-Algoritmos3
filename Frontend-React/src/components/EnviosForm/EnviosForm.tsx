import { Button, Divider, MenuItem, Select, TextField } from '@mui/material'
import { useId, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Card } from '~/components/Card/Card'
import { useOnInit } from '~/utils/hooks'
import '~/components/EnviosForm/EnviosForm.css'
import {
    Envio,
    Estado,
    obtenerErrorPorCampo,
    type ValidationError,
} from '~/models/envios'
import { envioService } from '~/services/envios-service'
import { pedidosService } from '~/services/pedidosService'
import { Transportista } from '~/models/transportista'
import { getTransportistas } from '~/services/transportista-service'

const mensajeDeError = (error: unknown) =>
    error instanceof Error ? error.message : 'Ocurrió un error inesperado'

const obtenerTransportistaIdDeState = (state: unknown): string => {
    if (
        typeof state === 'object' &&
        state !== null &&
        'transportista' in state &&
        typeof state.transportista === 'string'
    ) {
        return state.transportista
    }

    return ''
}

export const EnviosForm = () => {
    const { pedidoId, envioId } = useParams()
    const location = useLocation()
    const navigate = useNavigate()
    const transportistaIdSeleccionado = obtenerTransportistaIdDeState(
        location.state,
    )
    const [envio, setEnvio] = useState(new Envio())
    const [transportistas, setTransportistas] = useState<Transportista[]>([])
    const [erroresValidacion, setErroresValidacion] = useState<
        ValidationError[]
    >([])
    const [error, setError] = useState<string | null>(null)

    const numeroSeguimientoId = useId()
    const clienteId = useId()
    const direccionId = useId()
    const localidadId = useId()
    const productoId = useId()
    const transportistaId = useId()
    const fechaEntregaId = useId()

    const esEdicion = envioId !== undefined
    const esVer = location.pathname.endsWith('/ver')

    const cargarTransportistas = async (
        pagina: number = 1,
    ): Promise<Transportista[]> => {
        try {
            const result = await getTransportistas(pagina)
            setTransportistas(result.data)
            setError(null)
            return result.data
        } catch (e: unknown) {
            setError((e as Error).message)
            return []
        }
    }

    useOnInit(async () => {
        const transportistasCargados = await cargarTransportistas()
        try {
            if (esEdicion) {
                const envioExistente = await envioService.getEnvio(
                    Number(envioId),
                )

                envioExistente.fechaEntrega =
                    envioExistente.fechaEntrega?.slice(0, 10) ?? ''

                setEnvio(envioExistente)
                } else if (pedidoId !== undefined) {
                const pedido = await pedidosService.obtenerPedido(Number(pedidoId))

                if (!pedido) {
                    setError('No se encontró el pedido')
                    return
                }
                setEnvio(
                    new Envio(
                        undefined,
                        transportistasCargados.find(
                            (transportista) =>
                                transportista.id?.toString() ===
                                transportistaIdSeleccionado,
                        ),
                        '',
                        pedido,
                        Estado.EN_CAMINO,
                    ),
                )
            }
        } catch (e: unknown) {
            setError(mensajeDeError(e))
        }
    })

    const actualizar = (valor: string) => {
        const nuevoEnvio = Object.assign(new Envio(), envio)
        nuevoEnvio.fechaEntrega = valor
        setError(null)
        setEnvio(nuevoEnvio)
    }

    const cambiarTransportista = (transportistaId: string) => {
        const transportista = transportistas.find(
            (t) => t.id?.toString() === transportistaId,
        )

        if (!transportista) {
            return
        }

        const nuevoEnvio = Object.assign(new Envio(), envio)
        nuevoEnvio.transportista = transportista
        setEnvio(nuevoEnvio)
    }

    const cambiarFecha = (fecha: string) => {
        actualizar(fecha)
    }

    const guardar = async () => {
        setError(null)
        const errores = envio.validar()
        setErroresValidacion(errores)
        if (errores.length > 0) {
            return
        }
        try {
            if (esEdicion) {
                await envioService.actualizarEnvio(envio)
            } else {
                await envioService.crearEnvio(envio)
            }
            const pedidoActualizado = Object.assign(
                Object.create(Object.getPrototypeOf(envio.pedido)),
                envio.pedido,
                { estado: 'DELIVERED' }
            )

            await pedidosService.actualizarPedido(pedidoActualizado)
            volver()
        } catch (e: unknown) {
            setError(mensajeDeError(e))
        }
    }

    const obtenerRutaDeRetorno = (state: unknown): string => {
        if (
            typeof state === 'object' &&
            state !== null &&
            'volverA' in state &&
            typeof state.volverA === 'string'
        ) {
            return state.volverA
        }

        return '/pedidos'
    }

    const volverA = obtenerRutaDeRetorno(location.state)

    const volver = () => {
        navigate(volverA)
    }

    const errorDe = (campo: string) =>
        obtenerErrorPorCampo(erroresValidacion, campo)

    const fechaMinima = new Date()
    fechaMinima.setDate(fechaMinima.getDate() + 1)

    return (
        <div className="main">
            <Button className="boton-volver" onClick={volver}>
                <span aria-hidden="true">←</span>
                Volver a {volverA === '/envios' ? 'envíos' : 'pedidos'}
            </Button>
            <h1 className="titulo">
                {esEdicion ? 'Editar envio' : 'Nuevo envio'}
            </h1>
            <Card className="formulario">
                <div className="campo">
                    <label htmlFor={numeroSeguimientoId}>
                        N° de seguimiento
                    </label>
                    <TextField
                        id={numeroSeguimientoId}
                        disabled
                        size="small"
                        value={envio.pedido?.getNumeroSeguimiento()}
                        error={!!errorDe('numeroSeguimiento')}
                        helperText={errorDe('numeroSeguimiento')}
                    />
                </div>
                <div className="campo">
                    <label htmlFor={clienteId}>Cliente</label>
                    <TextField
                        id={clienteId}
                        disabled
                        size="small"
                        value={envio.pedido?.cliente}
                        error={!!errorDe('cliente')}
                        helperText={errorDe('cliente')}
                    />
                </div>
                <div className="campo">
                    <label htmlFor={direccionId}>Dirección</label>
                    <TextField
                        id={direccionId}
                        disabled
                        size="small"
                        value={envio.pedido?.direccion}
                        error={!!errorDe('direccion')}
                        helperText={errorDe('direccion')}
                    />
                </div>
                <div className="campo">
                    <label htmlFor={localidadId}>Localidad</label>
                    <TextField
                        id={localidadId}
                        disabled
                        size="small"
                        value={envio.pedido?.localidad}
                        error={!!errorDe('localidad')}
                        helperText={errorDe('localidad')}
                    />
                </div>
                <div className="campo">
                    <label htmlFor={productoId}>Producto</label>
                    <TextField
                        id={productoId}
                        disabled
                        size="small"
                        value={envio.pedido?.producto}
                        error={!!errorDe('producto')}
                        helperText={errorDe('producto')}
                    />
                </div>
                <div className="campo">
                    <label htmlFor={transportistaId}>Transportista</label>
                    <Select
                        id={transportistaId}
                        value={envio.transportista?.id?.toString() ?? ''}
                        displayEmpty
                        size="small"
                        disabled={esVer}
                        error={!!errorDe('transportista')}
                        onChange={(event) =>
                            cambiarTransportista(event.target.value)
                        }
                    >
                        <MenuItem value="" disabled>
                            Seleccionar transportista
                        </MenuItem>

                        {transportistas.map((transportista) => (
                            <MenuItem
                                key={transportista.id}
                                value={transportista.id?.toString()}
                            >
                                {transportista.nombre}
                            </MenuItem>
                        ))}
                    </Select>
                    {errorDe('transportista') && (
                        <span className="campo-error">
                            {errorDe('transportista')}
                        </span>
                    )}
                </div>
                <div className="campo">
                    <label htmlFor={fechaEntregaId}>
                        Fecha estimada de entrega
                    </label>
                    <TextField
                        id={fechaEntregaId}
                        type="date"
                        size="small"
                        disabled={esVer}
                        value={envio.fechaEntrega}
                        onChange={(event) => cambiarFecha(event.target.value)}
                        error={!!errorDe('fechaEntrega')}
                        helperText={errorDe('fechaEntrega')}
                        slotProps={{
                            htmlInput: {
                                min: new Date(
                                    fechaMinima.getTime() -
                                    fechaMinima.getTimezoneOffset() * 60000,
                                )
                                    .toISOString()
                                    .slice(0, 10),
                            },
                        }}
                    />
                </div>
                {error && (
                    <p className="error" role="alert">
                        {error}
                    </p>
                )}
                <Divider />
                <div className="acciones">
                    <Button
                        variant="outlined"
                        className="boton-cancelar"
                        onClick={volver}
                        disabled={esVer}
                    >
                        Cancelar
                    </Button>
                    <Button variant="contained" disabled={esVer} onClick={guardar}>
                        Guardar
                    </Button>
                </div>
            </Card>
        </div>
    )
}
