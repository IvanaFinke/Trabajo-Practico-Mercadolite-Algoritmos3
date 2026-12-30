import axios from 'axios'
import type { PaginaElementoJSON } from '~/models/paginado'
import { Transportista, type TransportistaJSON } from '~/models/transportista'
import { REST_SERVER_URL } from '~/utils/constants'

const URL_TRANSPORTISTAS = `${REST_SERVER_URL}/transportistas`

export const getTransportistas = async (pagina: number = 1) => {
  const response = await axios.get<PaginaElementoJSON<TransportistaJSON>>(URL_TRANSPORTISTAS,
    { params:{pagina,limite: 10,},}
  )
  return{
  ...response.data,
  data: response.data.data.map((transportistaJSON) =>
    Transportista.fromJson(transportistaJSON)
  )}
}

export const getTransportista = async (id: number) => {
  const response = await axios.get<TransportistaJSON>(
    `${URL_TRANSPORTISTAS}/${id}`
  )
  return Transportista.fromJson(response.data)
}

export const eliminarTransportista = async (id: number) => {
  await axios.delete(`${URL_TRANSPORTISTAS}/${id}`)
}

export const crearTransportista = async (transportista: Transportista) => {
  await axios.post(URL_TRANSPORTISTAS, transportista.toJSON())
}

export const actualizarTransportista = async (transportista: Transportista) => {
  await axios.put(
    `${URL_TRANSPORTISTAS}/${transportista.id}`,
    transportista.toJSON()
  )
}