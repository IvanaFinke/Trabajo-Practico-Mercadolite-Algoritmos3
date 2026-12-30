import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import type { Envio } from '../../models/envios'
import EnviosRow from '../EnviosRow/EnviosRow'
import '~/components/EnviosTable/EnviosTable.css'

interface Props {
  envios: Envio[]
  error: string | null
  entregar: (id: number) => void | Promise<void>
}

const EnviosTable = ({ envios, error, entregar }: Props) => {
  return (
    <div>
      <TableContainer component={Paper} className="envios-table-container">
        <Table className="envios-table">
          <TableHead>
            <TableRow className="envios-table-header-row">
              <TableCell className="envios-table-header-cell">
                N° DE SEGUIMIENTO
              </TableCell>
              <TableCell className="envios-table-header-cell">
                CLIENTE
              </TableCell>
              <TableCell className="envios-table-header-cell">
                DESTINO
              </TableCell>
              <TableCell className="envios-table-header-cell">ESTADO</TableCell>
              <TableCell className="envios-table-header-cell">
                TRANSPORTISTA
              </TableCell>
              <TableCell className="envios-table-header-cell">
                FECHA ESTIMADA
              </TableCell>
              <TableCell className="envios-table-header-cell" align="right">
                ACCIONES
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {envios.map((envio) => (
              <EnviosRow
                envio={envio}
                key={envio.id}
                entregar={entregar}
              ></EnviosRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {error && (
        <div className="toast error" role="status">
          {error}
        </div>
      )}
    </div>
  )
}

export default EnviosTable
