import { useLocation, useNavigate } from 'react-router-dom'
import '~/components/Sidebar/Sidebar.css'
import { Button, Typography } from '@mui/material'

const Sidebar = () => {
    const navigate = useNavigate()
    const { pathname } = useLocation()

    return (
        <nav className="sidebar">
            <div className="sidebar-title">
                <span>E</span>
                <Typography align="left">Envios</Typography>
            </div>
            <Button
                type="button"
                className={`navbar-option ${pathname === '/dashboard' ? 'active' : ''}`}
                onClick={() => navigate('/dashboard')}
            >
                Dashboard
            </Button>
            <Button
                type="button"
                className={`navbar-option ${pathname === '/pedidos' ? 'active' : ''}`}
                onClick={() => navigate('/pedidos')}
            >
                Pedidos
            </Button>
            <Button
                type="button"
                className={`navbar-option ${pathname === '/envios' ? 'active' : ''}`}
                onClick={() => navigate('/envios')}
            >
                Envios
            </Button>
            <Button
                type="button"
                className={`navbar-option ${pathname === '/transportistas' ? 'active' : ''}`}
                onClick={() => navigate('/transportistas')}
            >
                Transportistas
            </Button>
        </nav>
    )
}

export default Sidebar
