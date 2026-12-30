import { Button, MenuItem, Select, TableCell, TableRow } from '@mui/material'
import type { Dispatch, FC, SetStateAction } from 'react'
import type { Pedido } from '~/models/pedidos'
import type { Transportista } from '~/models/transportista'

interface Props {
    pedido: Pedido
    transportistas: Transportista[]
    transportistaSeleccionado : string
    setTransportistaSeleccionado : Dispatch<SetStateAction<string>>
    generarEnvio : (pedido :Pedido) => void
}

const PedidoRow: FC<Props> = ({ pedido, transportistas, transportistaSeleccionado, setTransportistaSeleccionado, generarEnvio }) => {
    return (
        <TableRow
            key={pedido.getNumeroSeguimiento()}
            className="pending-table-row"
        >
            <TableCell className="pending-table-cell">
                {pedido.getNumeroSeguimiento()}
            </TableCell>
            <TableCell align="left" className="pending-table-cell">
                {pedido.cliente}
            </TableCell>
            <TableCell align="left" className="pending-table-cell">
                {pedido.getDestino()}
            </TableCell>
            <TableCell align="left" className="pending-table-cell">
                {pedido.producto}
            </TableCell>
            <TableCell align="left" className="pending-table-cell">
                <Select
                    className="pending-table-select"
                    value={transportistaSeleccionado}
                    displayEmpty
                    size="small"
                    onChange={(event) =>
                        setTransportistaSeleccionado(event.target.value)
                    }
                >
                    <MenuItem value="" disabled>
                        Seleccionar transportista
                    </MenuItem>

                    {transportistas.map((transportista) => (
                        <MenuItem
                            key={transportista.id}
                            value={String(transportista.id)}
                        >
                            {transportista.nombre}
                        </MenuItem>
                    ))}
                </Select>
            </TableCell>
            <TableCell align="left" className="pending-table-cell">
                <Button
                    disabled={transportistaSeleccionado === ''}
                    type="button"
                    variant="contained"
                    onClick={() => generarEnvio(pedido)}
                    className="pending-table-button"
                >
                    Confirmar
                </Button>
            </TableCell>
        </TableRow>
    )
}

export default PedidoRow
