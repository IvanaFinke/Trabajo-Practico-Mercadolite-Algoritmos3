import axios from 'axios'
import type { EnvioJSON } from '../models/envios'
import { Envio } from '../models/envios'
import { REST_SERVER_URL } from '../utils/constants'
import { PaginaElementoJSON } from '~/models/paginado'

const URL_ENVIOS = `${REST_SERVER_URL}/envios`

export class EnvioService {
    getEnvios = async (
        estado?: string,
        busqueda: string = '',
        pagina: number = 1,
        limite: number = 10,
    ) => {
        const response = await axios.get<PaginaElementoJSON<EnvioJSON>>(
            URL_ENVIOS,
            {
                params: {
                    estado,
                    busqueda,
                    pagina,
                    limite,
                },
            },
        )
        return {
            ...response.data,
            data: response.data.data.map((envioJSON) =>
                Envio.fromJson(envioJSON),
            ),
        }
    }

    getEnvio = async (id: number) => {
        const response = await axios.get<EnvioJSON>(`${URL_ENVIOS}/${id}`)
        return Envio.fromJson(response.data)
    }

    eliminarEnvio = async (id: number) => {
        await axios.delete(`${URL_ENVIOS}/${id}`)
    }

    crearEnvio = async (envio: Envio) => {
        await axios.post(URL_ENVIOS, envio.toJSON())
    }

    actualizarEnvio = async (envio: Envio) => {
        await axios.put(`${URL_ENVIOS}/${envio.id}`, envio.toJSON())
    }

    entregarEnvio = async (id: number) => {
        const response = await axios.put(`${URL_ENVIOS}/${id}/entregar`)
        return Envio.fromJson(response.data)
    }

    getDemorados = async (pagina: number = 1) => {
        const response = await axios.get<PaginaElementoJSON<EnvioJSON>>(
            `${URL_ENVIOS}`,
            { params: { filtro: 'Demorados', pagina, limite: 4 } },
        )
        return {
            ...response.data,
            data: response.data.data.map((envioJson) =>
                Envio.fromJson(envioJson),
            ),
        }
    }

    getProxEntregas = async (pagina: number = 1) => {
        const response = await axios.get<PaginaElementoJSON<EnvioJSON>>(
            `${URL_ENVIOS}`,
            { params: { filtro: 'En camino', pagina, limite: 4 } },
        )
        return {
            ...response.data,
            data: response.data.data.map((envioJson) =>
                Envio.fromJson(envioJson),
            ),
        }
    }
}

export const envioService: EnvioService = new EnvioService()
