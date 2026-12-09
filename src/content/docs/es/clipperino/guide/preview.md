---
title: Vista previa
description: Carga tu vídeo, ve tus clips en una línea de tiempo interactiva, arrastra con imán, salta entre clips y muestra subtítulos.
---

La pestaña **Preview** comprueba tus clips con el vídeo real. No se sube nada: el vídeo se reproduce directamente desde tu disco.

![La pestaña Preview con el reproductor de vídeo y la línea de tiempo de clips](/clipperino/preview.png)

## Cargar el vídeo

Usa **Load Video** en la cabecera, o suelta un archivo de vídeo en cualquier parte de la página.

| Navegador | Comportamiento |
| --- | --- |
| Chrome, Edge (File System Access API) | El selector se abre en tu carpeta de vídeos y Clipperino **recuerda el archivo**, así que al restaurar una sesión el botón pone **Re-import Video** y lo reabre con un clic. |
| Otros navegadores | Se abre un diálogo de archivos normal cada vez. |

Tipos de vídeo aceptados: `.mp4`, `.m4v`, `.mov`, `.webm`, `.mkv`, `.avi` (y cualquier cosa que el navegador indique como `video/*`). Que se reproduzca depende de los códecs de tu navegador. Consulta [Solución de problemas](/es/clipperino/guide/troubleshooting/).

Cuando el vídeo está listo, un aviso indica su nombre y duración, por ejemplo *"Video loaded: stream.mp4 (00:42:10)"*.

### La comprobación de vídeo equivocado

Para evitar que emparejes una transcripción con el archivo equivocado, Clipperino compara duraciones. Un vídeo que sea **más de 3 segundos más corto** que la última hora de fin de la transcripción se rechaza:

> Wrong video: short.mp4 is 00:05:00 long, but the transcript runs 00:42:10.

El vídeo anterior (si había) se mantiene cargado. La comprobación también funciona al revés: si importas una transcripción más larga con un vídeo más corto cargado, el vídeo se descarga.

Si un proyecto recuerda el nombre de un vídeo y cargas otro archivo, el aviso añade *"The saved video was ..."*.

**Clear Video** descarga el vídeo (tras confirmar) y olvida el archivo recordado.

## Controles del reproductor

![La barra de transporte](/clipperino/transport.png)

| Control | Qué hace |
| --- | --- |
| Saltar atrás / saltar adelante | **Previous Clip** / **Next Clip**. Salta al inicio del clip anterior o siguiente (una tolerancia de 0,5 s evita quedarse atascado en el clip en el que estás). Sin clip anterior, *Previous* va al principio; sin siguiente aparece *"No more clips ahead"*. |
| Reproducir / pausar | **Play/Pause**. |
| **CC** | Activa o desactiva los subtítulos. Muestran la línea de la transcripción del momento actual para que leas lo que se dice. |
| Volumen, salida | Consulta [Audio](/es/clipperino/guide/audio/). |

### Atajos de teclado

Funcionan solo en la pestaña Preview, y no mientras un campo de texto tiene el foco.

| Tecla | Acción |
| --- | --- |
| `Space` | Reproducir / pausar (un botón con el foco conserva su propio comportamiento de `Space`). |
| `←` / `→` | Retroceder / avanzar 5 segundos. |

## La línea de tiempo

La línea de tiempo muestra todo el vídeo como una regla con cada clip como un **bloque con nombre**, el cursor de reproducción como una línea roja y la duración del vídeo arriba a la derecha.

| Acción | Cómo |
| --- | --- |
| Saltar a un clip | Haz clic en su bloque. Un aviso confirma *"Jumped to clip: name"*. |
| Arrastrar | Pulsa sobre la regla o la línea de tiempo y arrastra el cursor. |
| Imán | Al arrastrar, el cursor **se pega a los bordes de los clips** y una marca amarilla **Snapped** indica cuándo ocurre. |
| Zoom | Botones **Zoom In** / **Zoom Out**, o escribe un porcentaje en la casilla de zoom (del 10 % hasta el máximo). La línea de tiempo se desplaza horizontalmente al ampliar. |

Los bloques de las [sugerencias con IA](/es/clipperino/guide/ai/) son discontinuos y violetas; al hacer clic en uno se previsualiza.

:::note[Alcance de la línea de tiempo]
La línea de tiempo cubre el vídeo, o la transcripción y los clips cuando duran más, así que funciona incluso antes de cargar un vídeo. *"Import a transcript or load a video to see the timeline"* solo aparece cuando no hay ninguno de los dos.
:::

## Diálogo de ayuda

El **?** junto a **Preview** resume estos pasos y enlaza con el tour interactivo.

![El diálogo de ayuda de Preview](/clipperino/help-preview.png)
