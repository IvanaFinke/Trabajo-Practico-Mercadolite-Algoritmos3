import '~/components/Card/Card.css'

import { Paper } from '@mui/material'
import type { ReactNode } from 'react'

type CardProps = {
    children: ReactNode
    className?: string
}

export const Card = ({ children, className = '' }: CardProps) => (
    <Paper variant="outlined" className={`card ${className}`}>
        {children}
    </Paper>
)
