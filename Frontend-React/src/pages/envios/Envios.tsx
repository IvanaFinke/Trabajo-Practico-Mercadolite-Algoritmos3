import { Button, MenuItem, Select, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import EnviosTable from '~/components/EnviosTable/EnviosTable'
import { Envio, Estado } from '../../models/envios'
import '~/pages/envios/Envios.css'
import SearchInput from '~/components/SearchInput/SearchInput'
import { envioService } from '~/services/envios-service'

const EnviosPage = () => {
    const [estadoSeleccionado, setEstadoSeleccionado] = useState<
        'todos' | Estado
    >('todos')
    const [busqueda, setbusqueda] = useState('')
    const [envios, setEnvios] = useState<Envio[]>([])
    const [paginaActual, setPaginaActual] = useState(1)
    const [hayMasPaginas, setHayMasPaginas] = useState(false)
    const elementosPorPagina = 10
    const [error, setError] = useState<string | null>(null)

    const cargarEnvios = async (
        busqueda?: string,
        paginaActual: number = 1,
    ) => {
        try {
            const nuevosEnvios = await envioService.getEnvios(
                estadoSeleccionado === 'todos' ? undefined : estadoSeleccionado,
                busqueda,
                paginaActual,
                elementosPorPagina,
            )
            setEnvios([...nuevosEnvios.data])
            setHayMasPaginas(nuevosEnvios.hasMore)
            setError(null)
        } catch (e) {
            setError((e as Error).message)
        }
    }

    useEffect(() => {
        cargarEnvios(busqueda, paginaActual)
    }, [busqueda, paginaActual,estadoSeleccionado])

    const entregar = async (id: number) => {
        try {
            const envioActualizado = await envioService.entregarEnvio(id)

            setEnvios((enviosActuales) =>
                enviosActuales.map((envio) =>
                    envio.id === id ? envioActualizado : envio,
                ),
            )
        } catch (e) {
            setError((e as Error).message)
        }
    }

    return (
        <section className="envios-page">
            <header className="envios-page-header">
                <div className="envios-page-copy">
                    <Typography variant="h4" className="envios-page-title">
                        Envios
                    </Typography>
                    <div className="envios-estado-filtro">
                        <Typography component="span">Estado:</Typography>

                        <Select
                            size="small"
                            value={estadoSeleccionado}
                            className="envios-estado-select"
                            onChange={(event) => {
                                setEstadoSeleccionado(
                                    event.target.value as 'todos' | Estado,
                                )
                                setPaginaActual(1)
                            }}
                        >
                            <MenuItem value="todos">Todos</MenuItem>
                            <MenuItem value={Estado.EN_CAMINO}>
                                En camino
                            </MenuItem>
                            <MenuItem value={Estado.DEMORADO}>
                                Demorado
                            </MenuItem>
                            <MenuItem value={Estado.ENTREGADO}>
                                Entregado
                            </MenuItem>
                        </Select>
                    </div>
                </div>
                <SearchInput
                    className="envios-search"
                    placeholder="Buscar por n° o cliente"
                    value={busqueda}
                    onChange={(value) => {
                        setbusqueda(value)
                        setPaginaActual(1)
                    }}
                    onSearch={(value) => {
                        setPaginaActual(1)
                        cargarEnvios(value)
                    }}
                />
            </header>
            <EnviosTable envios={envios} error={error} entregar={entregar} />
            <Button
                onClick={() => setPaginaActual((p) => p - 1)}
                disabled={paginaActual === 1}
                className="envios-pagina-anterior"
            >
                Anterior
            </Button>

            <span className="envios-paginas">{paginaActual}</span>

            <Button
                onClick={() => setPaginaActual((p) => p + 1)}
                disabled={!hayMasPaginas}
                className="envios-pagina-siguiente"
            >
                Siguiente
            </Button>
        </section>
    )
}

export default EnviosPage
