import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material'
import type { Dispatch, FC, SetStateAction } from 'react'
import '~/components/PedidosTable/PedidosTable.css'
import type { Pedido } from '~/models/pedidos'
import type { Transportista } from '~/models/transportista'
import PedidoRow from '../PedidoRow/PedidoRow'

interface Props {
    pedidos: Pedido[]
    transportistas: Transportista[]
    transportistaSeleccionado : string
    setTransportistaSeleccionado : Dispatch<SetStateAction<string>>
    generarEnvio : (pedido :Pedido) => void
}

const PedidosTable: FC<Props> = ({ pedidos, transportistas, transportistaSeleccionado,setTransportistaSeleccionado,generarEnvio}) => {
    return (
        <TableContainer className="pending-table-container">
            <Table className="pending-table">
                <TableHead>
                    <TableRow className="pending-table-header-row">
                        <TableCell className="pending-table-header-cell">
                            N° De seguimiento
                        </TableCell>
                        <TableCell
                            align="left"
                            className="pending-table-header-cell"
                        >
                            Cliente
                        </TableCell>
                        <TableCell
                            align="left"
                            className="pending-table-header-cell"
                        >
                            Destino
                        </TableCell>
                        <TableCell
                            align="left"
                            className="pending-table-header-cell"
                        >
                            Producto
                        </TableCell>
                        <TableCell
                            align="left"
                            className="pending-table-header-cell"
                        >
                            Transportista
                        </TableCell>
                        <TableCell
                            align="left"
                            className="pending-table-header-cell"
                        >
                            Acciones
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {pedidos.map((row) => (
                        <PedidoRow
                            pedido={row}
                            key={row.id}
                            transportistas={transportistas}
                            transportistaSeleccionado={transportistaSeleccionado}
                            setTransportistaSeleccionado={setTransportistaSeleccionado}
                            generarEnvio={generarEnvio}
                        />
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default PedidosTable
