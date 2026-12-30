import type { ReactNode } from 'react'
import { Context } from '~/context/Context'

export const Provider = ({ children }: { children: ReactNode }) => {
    const value = {}
    return <Context.Provider value={value}>{children}</Context.Provider>
}
