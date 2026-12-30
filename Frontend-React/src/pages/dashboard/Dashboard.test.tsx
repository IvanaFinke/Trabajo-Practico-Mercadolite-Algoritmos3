import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

import { DashboardModel } from '~/models/dashboard'
import { dashboardService } from '~/services/dashboard-service'
import Dashboard from '~/pages/dashboard/Dashboard'

import { beforeEach, describe, expect, test, vi } from 'vitest'

const dashboardConDemorados = new DashboardModel(
    new Map([
        ['Pendientes de envío', 6],
        ['En camino', 8],
        ['Entregados hoy', 3],
        ['Demorados', 2],
    ]),
    [],
    []
)

const dashboardSinDemorados = new DashboardModel(
    new Map([
        ['Pendientes de envío', 6],
        ['En camino', 8],
        ['Entregados hoy', 3],
    ]),
    [],
    []
)

beforeEach(() => {
    vi.clearAllMocks()
})

describe('Dashboard', () => {

    test('se pinta la card de envíos demorados', async () => {
        vi.spyOn(dashboardService, 'getDashboard')
            .mockResolvedValue(dashboardConDemorados)

        render(
            <BrowserRouter>
                <Dashboard />
            </BrowserRouter>
        )

        const card = await screen.findByTestId(
            'estado-card-Demorados'
        )

        expect(card).toBeTruthy()
        expect(card.textContent).toContain('Demorados')
        expect(card.textContent).toContain('2')
    })

    test('no se pinta la card de envíos demorados', async () => {
        vi.spyOn(dashboardService, 'getDashboard')
            .mockResolvedValue(dashboardSinDemorados)

        render(
            <BrowserRouter>
                <Dashboard />
            </BrowserRouter>
        )

        expect(
            screen.queryByTestId('estado-card-Demorados')
        ).not.toBeTruthy()

        expect(
            await screen.findByTestId(
                'estado-card-En camino'
            )
        ).toBeTruthy()
    })
})