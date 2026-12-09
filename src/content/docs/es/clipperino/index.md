---
title: Clipperino
description: Una herramienta de navegador que convierte transcripciones con marcas de tiempo en clips con nombre, los previsualiza con tu vídeo y los exporta a JSON o EDL.
---

## ¿Qué es Clipperino?

Clipperino es una aplicación web para sacar clips de una grabación larga. Importas una **transcripción con marcas de tiempo** (un CSV), seleccionas las líneas que te interesan, las agrupas en **clips con nombre**, los compruebas con tu **vídeo local** en una línea de tiempo interactiva y los **exportas** a JSON o a un EDL para DaVinci Resolve.

Todo se ejecuta en tu navegador. La transcripción y el vídeo no salen de tu equipo (la única excepción es la función opcional de [sugerencias con IA](/es/clipperino/guide/ai/), que envía el texto de la transcripción a Google cuando lo pides).

:::note[Interfaz en inglés]
La aplicación está en inglés, así que esta documentación nombra los botones y mensajes tal y como aparecen en pantalla.
:::

![El editor de Clipperino con una transcripción, una selección y un clip guardado](/clipperino/clip-list.png)

## Características clave

- **Importación de CSV** con un botón o arrastrando y soltando, con detección automática del separador (`,` o `;`).
- **Tabla de transcripción con ventana de filas**, rápida con miles de líneas, con selección de rangos (`Shift` + clic) y búsqueda.
- **Gestión de clips**: crea, reedita, renombra y elimina clips. Una línea solo puede pertenecer a un clip.
- **Vista previa del vídeo** con línea de tiempo de clips (zoom, arrastre con imán, clip anterior/siguiente), subtítulos, volumen y selección de salida de audio.
- **Exportación** a JSON y a un EDL de marcadores de colores para DaVinci Resolve.
- **Archivos de proyecto**: guarda y reabre toda la sesión en un archivo `.clpproj` comprimido.
- **Sugerencias con IA** (opcional, con tu propia clave de Gemini): una lista corta de candidatos que revisas antes de quedártelos.
- **Guardado automático** en el navegador y una **PWA** instalable que funciona sin conexión.
- **Tour interactivo** sobre un proyecto de demostración incluido.

## Inicio rápido

1. Abre Clipperino y pulsa **Import CSV** (o suelta un archivo `.csv` en la página). Consulta el [formato CSV](/es/clipperino/guide/csv-format/).
2. En la pestaña **Editor**, haz clic en las líneas para seleccionarlas. `Shift` + clic selecciona un rango.
3. Pulsa **Add Clip**, ponle nombre y guárdalo.
4. Abre la pestaña **Preview**, pulsa **Load Video** y elige el vídeo que corresponde a la transcripción.
5. Pulsa **JSON** o **EDL** en el panel *Created Clips* para descargar tus clips.

:::tip[¿Es tu primera vez?]
Pulsa **Demo Project** en la cabecera (o **Take the interactive tour** en el diálogo de bienvenida) para probar todas las funciones en un proyecto preparado antes de usar tus archivos.
:::

## Siguientes pasos

| Quiero... | Lee |
| --- | --- |
| Empezar, instalar la app, probar la demo | [Primeros pasos](/es/clipperino/guide/getting-started/) |
| Preparar mi archivo de transcripción | [Formato CSV](/es/clipperino/guide/csv-format/) |
| Crear y editar clips | [Editor](/es/clipperino/guide/editor/) |
| Obtener candidatos con un modelo de IA | [Sugerencias con IA](/es/clipperino/guide/ai/) |
| Ver mis clips en una línea de tiempo | [Vista previa](/es/clipperino/guide/preview/) |
| Elegir dónde suena el audio | [Audio](/es/clipperino/guide/audio/) |
| Descargar clips o guardar mi trabajo | [Exportar y proyectos](/es/clipperino/guide/export/) |
| Resolver un problema | [Solución de problemas](/es/clipperino/guide/troubleshooting/) |
| Entender cómo está hecho | [Referencia técnica](/es/clipperino/technical/architecture/) |

## Compatibilidad con navegadores

Clipperino funciona en los navegadores basados en Chromium actuales (Chrome, Edge) y degrada con elegancia en el resto. Algunas comodidades requieren Chromium:

- Recordar tu archivo de vídeo entre sesiones (File System Access API).
- Elegir el dispositivo de salida de audio (`setSinkId`).

La aplicación está pensada para tabletas y pantallas mayores. Por debajo de 700 px de ancho muestra un aviso.

## Autor

- [@AlexDeveloperUwU](https://www.github.com/AlexDeveloperUwU)
