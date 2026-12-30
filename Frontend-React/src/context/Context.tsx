import { createContext } from 'react'

export type MercadoLiteContext = {}

export const Context = createContext<MercadoLiteContext | null>(null)
