import { Button, Chip, TableCell, TableRow } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import type { Transportista } from '../../models/transportista'

type TransportistaRowProps = {
  transportista: Transportista
  alEliminar: (transportista: Transportista) => void
}

export const TransportistaRow = ({
  transportista,
  alEliminar,
}: TransportistaRowProps) => {
  const navigate = useNavigate()

  const irAEditar = () => {
    navigate(`/transportistas/${transportista.id}`)
  }

  return (
    <TableRow data-testid="row">
      <TableCell>{transportista.nombre}</TableCell>
      <TableCell>{transportista.telefono}</TableCell>
      <TableCell>{transportista.cobertura}</TableCell>
      <TableCell>
        <Chip
          label={transportista.estaActivo() ? 'Activo' : 'Inactivo'}
          color={transportista.estaActivo() ? 'success' : 'default'}
          size="small"
        />
      </TableCell>
      <TableCell>
        {transportista.createdAt
          ? new Date(transportista.createdAt).toLocaleDateString('es-AR')
          : '-'}
      </TableCell>
      <TableCell align="right">
        <Button
          size="small"
          onClick={irAEditar}
          data-testid={`editar-${transportista.id}`}
        >
          Editar
        </Button>
        <Button
          size="small"
          color="error"
          onClick={() => alEliminar(transportista)}
          data-testid={`eliminar-${transportista.id}`}
        >
          Eliminar
        </Button>
      </TableCell>
    </TableRow>
  )
}