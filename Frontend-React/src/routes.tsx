import { Navigate, Route, Routes } from 'react-router-dom'
import { EnviosForm } from './components/EnviosForm/EnviosForm'
import { Layout } from './components/Layout/Layout'
import { TransportistaForm } from './components/TransportistaForm/TransportistaForm'
import Dashboard from './pages/dashboard/Dashboard'
import EnviosPage from './pages/envios/Envios'
import PedidosPage from './pages/pedidos/Pedidos'
import { TransportistasComponent } from './pages/transportistas/transportistas'

export const MercadoLiteRoutes = () => (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/pedidos" element={<PedidosPage />} />
                <Route path="/envios" element={<EnviosPage />} />
                <Route
                    path="/transportistas"
                    element={<TransportistasComponent />}
                />
                <Route
                    path="/transportistas/nuevo"
                    element={<TransportistaForm />}
                />
                <Route
                    path="/transportistas/:id"
                    element={<TransportistaForm />}
                />
                <Route
                    path="/pedidos/:pedidoId/nuevo-envio"
                    element={<EnviosForm />}
                />

                <Route path="/envios/:envioId/editar" element={<EnviosForm />} />
                <Route path="/envios/:envioId/ver" element={<EnviosForm />} />
                <Route path="*" element={<Navigate to="/dashboard" />} />
            </Route>
        </Routes>
)
