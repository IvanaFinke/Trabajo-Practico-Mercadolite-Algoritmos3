import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import TablaDashboard from '~/components/TablasDashboard/TablaDashboard'
import type { TipoTablaDashboard } from '~/components/TablasDashboard/TiposTablasDasboard'
import { DashboardModel } from '~/models/dashboard'
import { dashboardService } from '~/services/dashboard-service'
import { EstadoCard } from '../../components/EstadoCard/EstadoCard'
import { useOnInit } from '../../utils/hooks'
import './Dashboard.css'

const Dashboard = () => {
    const [dashboard, setDashboard] = useState<DashboardModel>(
        new DashboardModel(),
    )

    useOnInit(async ()=> {
        setDashboard(await dashboardService.getDashboard())
    })

    const tablasDashboard: TipoTablaDashboard[] = [
        {
            titulo: 'Envíos demorados',
            envios: dashboard.enviosDemorados,
            tipoTabla: 'demorados',
        },
        {
            titulo: 'Próximas entregas',
            envios: dashboard.proximasEntregas,
            tipoTabla: 'proxEntregas',
        },
    ]

    return (
        <section className="dashboard">
            <Typography variant="h4" className="titulo">
                Resumen
            </Typography> 
            <Box className="estados-entregas">
                {Array.from(dashboard.estados.entries(), ([key,value]) => 
                     <EstadoCard
                        key={key}
                        cantidadEstado={value}
                        nombreEstado={key}
                        testId={`estado-card-${key}`}
                        colorCant={dashboard.pintar(key)}
                    />
                )}
            </Box>
            <Box className="container-tablas">
                {tablasDashboard.map((tabla) => (
                    <TablaDashboard key={tabla.tipoTabla} {...tabla} />
                ))}
            </Box>
        </section>
    )
}

export default Dashboard
