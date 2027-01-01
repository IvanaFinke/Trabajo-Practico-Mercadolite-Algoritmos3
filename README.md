# Trabajo final de algoritmos 3: Mercadolite
Mercadolite es una aplicación e-commerce capaz de administrar compras y envíos para la materia Algoritmos 3 de la Universidad Nacional de San Martin <br>

[![CI](https://github.com/IvanaFinke/Trabajo-Practico-Mercadolite-Algoritmos3/actions/workflows/ci.yml/badge.svg)](https://github.com/IvanaFinke/Trabajo-Practico-Mercadolite-Algoritmos3/actions/workflows/ci.yml) [![codecov](https://codecov.io/gh/IvanaFinke/Trabajo-Practico-Mercadolite-Algoritmos3/graph/badge.svg?token=SMWWPGQ2PW)](https://codecov.io/gh/IvanaFinke/Trabajo-Practico-Mercadolite-Algoritmos3)

## Dependencias
| Dependencia | Versión |                                    Qué hace |
| :---------- | :-----: | ------------------------------------------: |
| Pnpm        | 11.25.0 | Administrar dependencias y ejecutar scripts |
| Vitest      |  5.0.2  |                            Test de frontend |
| Biome       |  0.3.3  |                      Formateo y refactoring |
| Node        | 24.20.0 |             Controlador del pool de eventos |
| Gradle      |  9.8.0  |              Administrador de proyectos JDK |
| PelelaJS    |  1.2.2  |          Framework MVC basado en Typescript |
| Kotest      |  6.2.5  |                 Test de backend para Kotlin |
| Axios       |  1.20.0 |              Comunicación con los endpoints |
| React       |  19.3.0 |Librería de componentes con lógica Typescript|


## Para ejecutarlo:
-Abrir terminal <br>
-En github ir a "<> Code" -> "HTTPS" -> copiar url HTTPS <br>
-Escribir en terminal git clone https://github.com/IvanaFinke/Trabajo-Practico-Mercadolite-Algoritmos3.git <br>
-Pararse en la carpeta con cd Trabajo-Practico-Mercadolite-Algoritmos3 <br>

### Primero el backend Kotlin:
-Ir a la carpeta del back en Kotlin cd Backend-Kotlin
-Ejecutar el proyecto Gradle ./gradlew bootRun

### Segundo el back de Pelela:
- cd Backend-Pelela
-Dirigirse al archivo package.json con dir package.json <br>
-Instalar pnpm con pnpm install <br>
-Ejecutar con pnpm run dev <br>

### Frontend React:
- cd Frontend-React
-Dirigirse al archivo package.json con dir package.json <br>
-Instalar pnpm con pnpm install <br>
-Ejecutar con pnpm run dev <br>

## Capturas:
### Frontend con el framework Pelela <br>
<strong>Login </strong><br>

![Login](capturas/login-pelela.png) <br>

<strong>Catalogo</strong> <br>

![Catalogo](capturas/catalogo-pelela.png)

<strong>Resultados de la busqueda</strong> <br>

![Busqueda](capturas/busqueda-pelela.png)

<strong>Detalle y reseñas del pedido de polvo protéico</strong> <br>

![Detalle](capturas/detalle-pelela1.png)
![Reseñas](capturas/detalle-pelela2.png)

<strong>Hacer un pedido</strong> <br>

![HacerPedido](capturas/hacer-pedido-pelela.png)

<strong>Validaciones del form de hacer un pedido</strong> <br>

![ValidarHacerPedido](capturas/validaciones-pelela.png)

<strong>Mis pedidos vacío</strong> <br>

![MisPedidoVacio](/capturas/mis-pedidos-vacio.png)

<strong>Confirmar pedido</strong> <br> 

![Confirmar pedido](/capturas/confirmar-pedido-pelela.png)

<strong>Mis pedidos lleno</strong> <br>

![MisPedidosLleno](/capturas/mis-pedidos-pelela.png)
![MisPedidosLleno2](/capturas/mis-pedidos-pelela2.png)

### Frontend en React

<strong> Dashboard </strong><br>

![Dashboard](/capturas/dashboard-react.png)

<strong> Pedidos pendientes de envío </strong><br>

![Pedidos](/capturas/pedidos-transportista.png)

<strong> Confirmar pedido con validación </strong><br>

![ConfirmarPedidoReact](/capturas/confirmar-pedido-react.png)

<strong> Envíos del sistema </strong><br>

![Envios](/capturas/envios-react.png)

<strong> Envío 11 entregado </strong><br>

![Envio11entregado](/capturas/envio-11.png)

<strong> Envío 11 entregado reflejado en el dashboard </strong><br>
![dashboard1entregado](/capturas/dashboard-1entr.png)

<strong> Busqueda de envío con destinatario Walter </strong><br>

![Busquedaenvio](/capturas/busqueda-envio.react.png)

<strong> Panel de control de transportistas </strong><br>

![Transportistas](/capturas/transportistas.png)

<strong> Crear nuevo transportista </strong><br>

![Transportistas](/capturas/nuevo-transportista.png)


