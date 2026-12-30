import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Typography from '@mui/material/Typography'
import './TablaDashboard.css'
import type { TipoTablaDashboard } from './TiposTablasDasboard'

const TablaDashboard = ({ titulo, envios, tipoTabla }: TipoTablaDashboard) => {
    const descripRow = (envio: (typeof envios)[number]) => {
        return `${envio.cliente} ° ${envio.destino}`
    }

    const mostrarDato = (envio: (typeof envios)[number]) => {
        if ('diasDemorado' in envio) {
            return `${envio.diasDemorado} días`
        }

        const fecha = new Date(envio.fechaEntrega)

        return fecha.toLocaleDateString('es-AR', {
            day: '2-digit',
            month: '2-digit',
        })
    }

    const fechaTemplate = () => {
        return tipoTabla === 'demorados' ? 'fecha-demorado' : 'fecha-proximos'
    }

    return (
        <TableContainer className="tabla-dashboard">
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell colSpan={2}>
                            <Typography
                                className="titulo-tabla-dash"
                                variant="body1"
                            >
                                {titulo}
                            </Typography>
                        </TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {envios.map((envio) => (
                        <TableRow key={envio.numeroSeguimiento}>
                            <TableCell className="col-izq">
                                <Typography
                                    component="span"
                                    className="nombre-pedido"
                                >
                                    {envio.numeroSeguimiento}
                                </Typography>

                                <Typography
                                    component="p"
                                    variant="body1"
                                    className="descrip-tabla-dash"
                                >
                                    {descripRow(envio)}
                                </Typography>
                            </TableCell>

                            <TableCell className="col-der">
                                <Typography
                                    component="p"
                                    variant="body1"
                                    className={fechaTemplate()}
                                >
                                    {mostrarDato(envio)}
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default TablaDashboard
