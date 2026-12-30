import type { EnvioDemoradoDashboardModel, ProximaEntregaDashboardModel } from "~/models/dashboard";

interface TipoTablaDashboard {
    titulo: string
    envios: EnvioDemoradoDashboardModel[] | ProximaEntregaDashboardModel[]
    tipoTabla: 'demorados' | 'proxEntregas'
}

export type { TipoTablaDashboard }