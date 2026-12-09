---
title: Arquitectura
description: El stack, la regla de capas, el mapa de módulos y las convenciones del código de Clipperino.
---

Clipperino es una aplicación de una sola página que se ejecuta solo en el cliente. No hay backend: los archivos se leen en el navegador, el estado vive en memoria y en el almacenamiento local, y la única llamada de red es la petición opcional a Gemini.

## Stack

| Pieza | Elección |
| --- | --- |
| Interfaz | Vue 3 (`<script setup>`), JavaScript plano (sin TypeScript) |
| Estado | Pinia (stores de tipo setup) |
| Compilación | Vite, `vite-plugin-pwa` (Workbox) |
| Estilos | Tailwind CSS 3 con clases compartidas en `@layer components` |
| Iconos | Lucide (`@lucide/vue`) |
| Render del changelog | `marked` + `dompurify`, cargados bajo demanda al abrirlo por primera vez |
| Alojamiento | Cualquier alojamiento estático (Cloudflare Pages: build `npm run build`, salida `dist`) |

## Capas

Las dependencias van en un solo sentido:

```text
components  →  composables / stores / services  →  lib
```

`lib/` es **puro**: sin Vue, sin APIs del navegador y sin reloj. Las marcas de tiempo y las fechas las pasan quienes llaman, lo que hace que cada función sea fácil de razonar y de probar.

## Mapa de módulos

### `src/lib/` (utilidades puras)

| Módulo | Responsabilidad |
| --- | --- |
| `csv` | Intérprete RFC 4180, detección del separador, detección de cabecera, recuento de filas omitidas. |
| `timecode` | `MM:SS` / `HH:MM:SS` ↔ segundos, duraciones, el desplazamiento de una hora del EDL. |
| `clips` | `buildClip` y la búsqueda del clip anterior/siguiente. |
| `text` | Búsqueda sin distinguir mayúsculas y segmentos de resaltado (mínimo 2 caracteres). |
| `timeline` | Marcas de la regla, geometría de los bloques de clip, búsqueda del imán. |
| `exporters` | `clipsToJson`, `clipsToEdl`. |
| `projectFormat` | Construcción y lectura del sobre `.clpproj` y nombres de archivo. Sin E/S. |
| `aiPrompt`, `aiClips` | Prompt de Gemini y validación de la respuesta del modelo en clips. |
| `popover`, `tourSteps` | Colocación de los globos del tour y los datos de sus pasos. |

### `src/stores/` (Pinia)

| Store | Contiene |
| --- | --- |
| `project` | Líneas de transcripción, clips, selección, modo de edición, sugerencias de IA, `demoActive`. |
| `media` | URL y metadatos del vídeo, estado de reproducción, subtítulos, clip anterior/siguiente, volumen y silencio. |
| `search` | Término de búsqueda, coincidencias y la coincidencia actual. |
| `ui` | Pestaña activa, modales (`ui.open(name, payload)`), avisos, `navigateToLine`, `ui.confirm()`, paso del tour, `updateReady`, `savedAt`. |

### `src/services/` (efectos secundarios)

| Servicio | Responsabilidad |
| --- | --- |
| `persistence` | Guardado automático en el almacenamiento local y restauración. |
| `importCsv`, `dropRouter` | Importación de CSV; enrutado de un archivo soltado según su tipo. |
| `exportClips`, `download` | Exportación JSON/EDL y descargas de archivos. |
| `projectFile` | Guardar/abrir `.clpproj`, gzip. |
| `videoPicker`, `handleStore` | Selector de la File System Access API y el handle recordado en IndexedDB. |
| `aiClient`, `aiSuggest` | Petición a Gemini con reintentos; flujo de sugerencias y ajustes. |
| `demo` | El proyecto de demostración y el inicio/salida del tour. |
| `pwa` | Registro del service worker y aviso de actualización. |
| `volumeStorage` | Persistencia del volumen y del silencio. |

### `src/composables/`

`useRowWindow` (filas de la transcripción con ventana), `useTimelineScrub`, `useTimelineZoom`, `useAudioOutputs`, `useFilePicker`, `useFileDrop` (la única zona de soltar de toda la app, en `App.vue`) y `useTourProgress`.

### `src/components/`

`editor/`, `preview/` y `modals/` contienen la interfaz de cada función, junto a la cabecera, el pie, los avisos, la capa de soltar, el banner de la demo, la capa del tour y el aviso de pantalla estrecha.

## Decisiones de diseño clave

- **Arrays inmutables.** Los arrays de los stores (`transcriptions`, `clips`, `selected`, `suggestions`) son `shallowRef` que se **reemplazan, nunca se mutan**. Las transcripciones grandes son baratas de seguir y los watchers se disparan de forma predecible.
- **Una línea pertenece a un solo clip.** `usedIndexSet` se deriva de todos los clips salvo el que se está editando, y tanto la selección individual como la de rango saltan esas líneas.
- **Tabla con ventana.** `useRowWindow` dibuja solo las filas cercanas a la zona visible para que miles de líneas se desplacen con fluidez.
- **Ambas pestañas permanecen montadas** y superpuestas (la inactiva está `inert` y atenuada), de modo que el vídeo y el desplazamiento de la tabla sobreviven al cambiar de pestaña y Preview nunca se reconstruye.
- **Las confirmaciones modales son promesas.** `ui.confirm()` se resuelve cuando el usuario responde, lo que mantiene lineales los flujos destructivos. Abrir cualquier otro modal rechaza una confirmación pendiente.
- **El guardado automático empieza tarde.** `startPersistence()` se ejecuta solo tras resolver el aviso de inicio. Un guardado anterior sobrescribiría la sesión guardada con una vacía.
- **Privacidad local primero.** La CSP de las compilaciones de producción solo permite red hacia `'self'` y `generativelanguage.googleapis.com`.
- **Nombres de campos de datos en español** (`inicio`, `fin`, `transcripcion`) se mantienen a propósito para que los archivos de versiones anteriores sigan funcionando.

## Incorporación y tour

El primer uso abre el diálogo de bienvenida (marca `clipperino_welcomed`). El tour **es** la demo: `TourOverlay` sigue los atributos `data-tour` y avanza cuando `useTourProgress` detecta la acción `until` del paso, leída del estado de los stores o de `ui.signal(name)` (`range`, `export`, `skip`, `clipBlock`, `scrub`, `keySeek`, `volume`, `zoom`). El `before` de cada paso reconstruye el estado que necesita, así que Atrás y Saltar funcionan desde cualquier punto, y un paso cuyo `requires` se perdió (un diálogo cancelado) retrocede.
