import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import '~/components/EstadoCard/EstadoCard.css'

interface EstadoCardProps {
    cantidadEstado: number | undefined
    nombreEstado: string | undefined
    colorCant: string | undefined
    testId? : string 
}

const nombresFormato = (nombreEstado : string | undefined) =>{
    if (nombreEstado === "Entregado") 
        {
            return "Entregados hoy"
        }
    if (nombreEstado === "Demorado"){
            return "Demorados"
    }
    else{
        return nombreEstado
    }
    
}

const EstadoCard = ({
    cantidadEstado,
    nombreEstado,
    colorCant,
    testId,
}: EstadoCardProps) => {
    return (
        <Card component="article" variant="outlined" className="card-estado" data-testid={testId}>
            <CardContent>
                <Typography variant="h4" className={colorCant}>
                    {cantidadEstado}
                </Typography>
                <Typography variant="body1" className="nombre-estado-card">
                    {nombresFormato(nombreEstado)}
                </Typography>
            </CardContent>
        </Card>
    )
}

export { EstadoCard, type EstadoCardProps }
