import axios from "axios";
import { type DashboardJSON, DashboardModel } from "~/models/dashboard";
import { REST_SERVER_URL } from '~/utils/constants'

const URL_DASHBOARD = `${REST_SERVER_URL}/dashboard`

export class DashboardService {
    async getDashboard(): Promise<DashboardModel> {
        const response = await axios.get<DashboardJSON>(URL_DASHBOARD)
        return DashboardModel.fromJson(response.data)
    }
}

export const dashboardService: DashboardService = new DashboardService()