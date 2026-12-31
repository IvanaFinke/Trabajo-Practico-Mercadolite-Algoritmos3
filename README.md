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


## Para ejecutarlo desde terminal sin VSCode:
-Abrir terminal en la URL del proyecto <br>
### Primero el backend Kotlin:
- cd Backend-Kotlin
- ./gradlew bootRun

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
Login <br>
<img width="958" height="422" alt="image" src="https://github.com/user-attachments/assets/49fb8fbd-0ceb-40a1-8bf2-294a34e5f00b" />

Catalogo <br>
<img width="959" height="417" alt="image" src="https://github.com/user-attachments/assets/fbe425b5-a7e8-45a9-bae3-19d6607ef3fe" />

Resultados de la busqueda <br>
<img width="959" height="419" alt="image" src="https://github.com/user-attachments/assets/15cfe172-5110-4f86-ade3-0f5d1202a0b8" />

Detalle y reseñas del pedido lápiz labial rojo con id 4 <br>
<img width="959" height="419" alt="image" src="https://github.com/user-attachments/assets/63a7ad7f-ceb8-47e1-984b-28594e24bf96" />
<img width="954" height="419" alt="image" src="https://github.com/user-attachments/assets/73af1f2d-49bb-4907-93b5-54d22ec24287" />

Hacer un pedido <br>
<img width="959" height="421" alt="image" src="https://github.com/user-attachments/assets/282beed9-937c-42cf-a087-eb2ad38493fb" />
<img width="959" height="418" alt="image" src="https://github.com/user-attachments/assets/ff35d5fa-cf73-40b5-9c8b-f3492398ad48" />

Validaciones del form de hacer un pedido <br>
<img width="431" height="415" alt="image" src="https://github.com/user-attachments/assets/49430340-a629-42a2-92e7-2edbb561bf90" />

Mis pedidos vacío <br>
<img width="959" height="418" alt="image" src="https://github.com/user-attachments/assets/c70d573f-02dd-4c1b-90d5-3789fb9988a7" />

Mis pedidos lleno <br>
<img width="956" height="418" alt="image" src="https://github.com/user-attachments/assets/a8ce4821-0d9b-4068-af95-bd1e04332a85" />
<img width="958" height="422" alt="image" src="https://github.com/user-attachments/assets/8e2c984a-aeba-4894-99cf-7419d3edb086" />







