import { Button, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PedidosTable from '~/components/PedidosTable/PedidosTable'
import SearchInput from '~/components/SearchInput/SearchInput'
import {type Pedido, PedidoStatus} from '~/models/pedidos'
import type { Transportista } from '~/models/transportista'
import '~/pages/pedidos/Pedidos.css'
import { pedidosService } from '~/services/pedidosService'
import { getTransportistas } from '~/services/transportista-service'
import { getMensajeError } from '~/utils/error-handling'
import { useOnInit } from '~/utils/hooks'
import { showToast } from '~/utils/useToast'

const PedidosPage = () => {
    const [pedidos, setPedidos] = useState<Pedido[]>([])
    const [transportistas, setTransportistas] = useState<Transportista[]>([])
    const [paginaActual, setPaginaActual] = useState(1)
    const [hayMasPaginas, setHayMasPaginas] = useState(false)

    const [clientName, setClientName] = useState('')
    const [busquedaAplicada, setBusquedaAplicada] = useState('')
    const [transportistaSeleccionado, setTransportistaSeleccionado] = useState('')
    const navigate = useNavigate()

    const cargarPedidos = async (
        clientNameFilter?: string,
        pagina: number = 1,
    ) => {
        try {
            const resultado = await pedidosService.obtenerPedidos(
                PedidoStatus.CONFIRMED,
                clientNameFilter,
                pagina,
            )
            setPedidos(resultado.data)
            setHayMasPaginas(resultado.hasMore)
        } catch (e: unknown) {
            showToast(getMensajeError(e), 'error')
        }
    }

    const cargarTransportistas = async () => {
        try {
            const resultado = await getTransportistas()
            setTransportistas(resultado.data)
        } catch (e: unknown) {
            showToast(getMensajeError(e), 'error')
        }
    }

    const generarEnvio = (pedido : Pedido) => {
        const transportista = transportistas.find(
            (item) => String(item.id) === transportistaSeleccionado,
        )

        if (!transportista) {
            return
        }

        navigate(`/pedidos/${pedido.id}/nuevo-envio`, {
            state: {
                transportista: transportista.id?.toString(),
                volverA: '/pedidos'
            },
        })
    }

    useEffect(() => {
        cargarPedidos(busquedaAplicada, paginaActual)
    }, [busquedaAplicada, paginaActual])

    useOnInit(() => {
        cargarTransportistas()
    })
    return (
        <section className="pedidos-page">
            <header className="pedidos-page-header">
                <div className="pedidos-page-copy">
                    <Typography className="pedidos-page-title" variant="h5">
                        Pedidos
                    </Typography>
                    <Typography
                        className="pedidos-page-description"
                        variant="body2"
                    >
                        Envios con los datos del cliente cargados. Asigna un
                        transportista y confirma para pasarlos a envios
                    </Typography>
                </div>
                <SearchInput
                    className="pedidos-search-form"
                    placeholder="Buscar por cliente"
                    value={clientName}
                    onChange={setClientName}
                    onSearch={(value) => {
                        setBusquedaAplicada(value)
                        setPaginaActual(1)
                    }}
                />
            </header>
            <PedidosTable pedidos={pedidos} transportistas={transportistas} transportistaSeleccionado={transportistaSeleccionado} setTransportistaSeleccionado={setTransportistaSeleccionado} generarEnvio={generarEnvio} />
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

export default PedidosPage
