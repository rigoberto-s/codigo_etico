# Código Ético — La ruta del ingeniero responsable

Juego educativo para el proyecto final de **Ética y Legislación en Tecnologías de la
Información (E-ELTI-3)**.

## Cómo jugar (sin instalar nada)

1. Descarga la carpeta completa (o el `.zip`) y descomprímela.
2. Abre **`index.html`** con doble clic (Chrome, Edge o Firefox).
3. Funciona **sin internet**: todas las librerías y fuentes vienen incluidas.

> Recomendado: pantalla completa (F11) y sonido activado para proyectar en clase.

## Contenido

| Unidad | Tema | Lecciones | Caso práctico | Reto |
|---|---|---|---|---|
| I | Fundamentos de la ética en las TIC | 15 preguntas | 3 decisiones | 8 preguntas contra reloj |
| II | Datos personales y derecho de la propiedad | 17 preguntas | 3 decisiones | 8 preguntas contra reloj |
| III | Delitos informáticos | 17 preguntas | 3 decisiones | 8 preguntas contra reloj |
| IV | Aplicaciones de la ética y la legislación en las TIC | 16 preguntas | 3 decisiones | 8 preguntas contra reloj |

Cada respuesta incluye su **retroalimentación con el fundamento ético o legal**
(CPEUM, LFPDPPP, LFDA, LFPPI, Código Penal Federal, LFPC, Ley de IA de la UE, etc.).

## Personalizar los datos del equipo

Edita el bloque `PROJECT` al inicio de `js/data.js` (nombres de los integrantes y grupo).

## Estructura

```
index.html          Página principal
css/styles.css      Estilos
js/data.js          Contenido: preguntas, casos y Códice legal (CC BY-SA 4.0)
js/app.js           Motor del juego (MIT)
vendor/             Librerías de terceros con sus licencias
```

## Privacidad

El juego solo guarda un alias y el progreso en el `localStorage` del navegador.
Nada se envía por internet. Desde **Mis datos (ARCO)** se pueden consultar, corregir o
borrar los datos. Ver el aviso de privacidad dentro del juego.

## Licencias

- Código: [MIT](LICENSE)
- Contenido: [CC BY-SA 4.0](LICENSE-CONTENIDO.md)
- Terceros: ver [CREDITOS.md](CREDITOS.md)
