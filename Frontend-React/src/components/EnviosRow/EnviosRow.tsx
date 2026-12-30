import { Chip, TableCell, TableRow } from '@mui/material'
import { type Envio, Estado } from '../../models/envios'
import EnviosActions from '../EnviosActions/EnviosActions'
import '~/components/EnviosRow/EnviosRow.css'

interface Props {
    envio: Envio
    entregar: (id: number) => void | Promise<void>
}

const EnviosRow = ({ envio, entregar }: Props) => {
    const [year, month, day] = envio.fechaEntrega.split('-').map(Number)
    const fecha = new Date(year, month - 1, day).toLocaleDateString('es-AR')

    return (
        <TableRow className="envios-table-row">
            <TableCell className="envios-table-cell">
                {envio.pedido?.getNumeroSeguimiento()}
            </TableCell>
            <TableCell className="envios-table-cell">
                {envio.pedido?.cliente}
            </TableCell>
            <TableCell className="envios-table-cell">
                {envio.pedido?.getDestino()}
            </TableCell>
            <TableCell className="envios-table-cell">
                <Chip
                    label={envio.estado}
                    color={
                        envio.estado === Estado.EN_CAMINO
                            ? 'warning'
                            : envio.estado === Estado.DEMORADO
                              ? 'error'
                              : 'success'
                    }
                    size="small"
                />
            </TableCell>
            <TableCell className="envios-table-cell">
                {envio.transportista?.nombre}
            </TableCell>
            <TableCell className="envios-table-cell">{fecha}</TableCell>
            <TableCell align="right" className="envios-table-cell">
                <EnviosActions envio={envio} entregar={entregar} />
            </TableCell>
        </TableRow>
    )
}

export default EnviosRow
