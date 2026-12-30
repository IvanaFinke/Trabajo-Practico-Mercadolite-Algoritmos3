import { Button } from '@mui/material'
import { Envio } from '../../models/envios'
import '~/components/EnviosActions/EnviosActions.css'
import { useNavigate } from 'react-router-dom'

interface Props {
    envio: Envio
    entregar: (id: number) => void | Promise<void>
}

const EnviosActions = ({ envio, entregar }: Props) => {
    const navigate = useNavigate()

    const irAEditar = () => {
        navigate(`/envios/${envio.id}/editar`, {
            state: {
                transportista: envio.transportista?.id?.toString(),
                volverA: '/envios'
            },
        })
    }

    const irAVer = () => {
        navigate(`/envios/${envio.id}/ver`, {
            state: {
                transportista: envio.transportista?.id?.toString(),
                volverA: '/envios'
            }
        })
    }
    return (
        <section className="envios-actions">
            <div className="envios-actions-links">
                <Button className="envios-actions-ver" onClick={irAVer}>
                    Ver
                </Button>
                <Button className="envios-actions-editar" disabled={envio.estaEntregado()} onClick={irAEditar}>
                    Editar
                </Button>
            </div>
            <Button
                className="envios-actions-entregar"
                onClick={() => entregar(envio.id!)}
                disabled={envio.estaEntregado()}
            >
                Entregar
            </Button>
        </section>
    )
}

export default EnviosActions
