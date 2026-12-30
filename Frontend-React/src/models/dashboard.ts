
interface DatosEnvioDashboard {
    numeroSeguimiento: string
    cliente: string
    destino: string
}

export type EnvioDemoradoDashboardModel = DatosEnvioDashboard & {
    diasDemorado: number
}

export type ProximaEntregaDashboardModel = DatosEnvioDashboard & {
    fechaEntrega: string
}

export type DashboardJSON = {
    estados: Record<string, number>
    proximasEntregas: ProximaEntregaDashboardModel[]
    enviosDemorados: EnvioDemoradoDashboardModel[]
}

export class DashboardModel {
    constructor(
        public estados: Map<string, number> = new Map(),
        public proximasEntregas: ProximaEntregaDashboardModel[] = [],
        public enviosDemorados: EnvioDemoradoDashboardModel[] = [],
    ) {}

    static fromJson(dashboardJSON: DashboardJSON): DashboardModel {
        return new DashboardModel(
            new Map(Object.entries(dashboardJSON.estados)),
            dashboardJSON.proximasEntregas,
            dashboardJSON.enviosDemorados
        )
    }

    pintar(estado : string): string {
        return estado === "Demorados" ? 'cantidad-demorados' : 'cantidad-estado'
    }
}
