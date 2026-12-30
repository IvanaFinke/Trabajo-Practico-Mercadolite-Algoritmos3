import {
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '~/components/Card/Card'
import { TransportistaRow } from '~/components/TransportistaRow/transportistaRow'
import type { Transportista } from '~/models/transportista'
import '~/pages/transportistas/transportistas.css'
import {
    eliminarTransportista,
    getTransportistas,
} from '~/services/transportista-service'
import { getMensajeError } from '~/utils/error-handling'
import { useOnInit } from '~/utils/hooks'
import { showToast } from '~/utils/useToast'

export const TransportistasComponent = () => {
  const navigate = useNavigate()
  const [transportistas, setTransportistas] = useState<Transportista[]>([])

  const cargarTransportistas = async () => {
    try {
      const resultado = await getTransportistas()
      setTransportistas(resultado.data)
    } catch (e) {
      showToast(getMensajeError(e), 'error')
    }
  }
  
  const eliminar = async (transportista: Transportista) => {
    try {
      await eliminarTransportista(transportista.id as number)
      setTransportistas((anteriores) =>
        anteriores.filter((t) => t.id !== transportista.id)
      )
      showToast('Transportista eliminado correctamente', 'success')
    } catch (e) {
      showToast(getMensajeError(e), 'error')
    }
  }

  useOnInit(cargarTransportistas)

  return (
    <div className="main transportistas">
      <div className="encabezado">
        <h1 className="titulo">Transportistas</h1>
        <Button
          variant="contained"
          onClick={() => navigate('/transportistas/nuevo')}
        >
          + Nuevo transportista
        </Button>
      </div>
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow className="encabezado-tabla">
                <TableCell>Nombre</TableCell>
                <TableCell>Teléfono</TableCell>
                <TableCell>Cobertura</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Creado</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transportistas.map((transportista) => (
                <TransportistaRow
                  transportista={transportista}
                  alEliminar={eliminar}
                  key={transportista.id}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </div>
  )
  
}
