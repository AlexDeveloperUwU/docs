---
title: Arquitectura
description: O stack, a regra de capas, o mapa de módulos e as convencións do código de Clipperino.
---

Clipperino é unha aplicación dunha soa páxina que se executa só no cliente. Non hai backend: os ficheiros lense no navegador, o estado vive en memoria e no almacenamento local, e a única chamada de rede é a petición opcional a Gemini.

## Stack

| Peza | Elección |
| --- | --- |
| Interface | Vue 3 (`<script setup>`), JavaScript plano (sen TypeScript) |
| Estado | Pinia (stores de tipo setup) |
| Compilación | Vite, `vite-plugin-pwa` (Workbox) |
| Estilos | Tailwind CSS 3 con clases compartidas en `@layer components` |
| Iconas | Lucide (`@lucide/vue`) |
| Render do changelog | `marked` + `dompurify`, cargados baixo demanda ao abrilo por primeira vez |
| Aloxamento | Calquera aloxamento estático (Cloudflare Pages: build `npm run build`, saída `dist`) |

## Capas

As dependencias van nun só sentido:

```text
components  →  composables / stores / services  →  lib
```

`lib/` é **puro**: sen Vue, sen APIs do navegador e sen reloxo. As marcas de tempo e as datas pásanas quen chama, o que fai que cada función sexa fácil de razoar e de probar.

## Mapa de módulos

### `src/lib/` (utilidades puras)

| Módulo | Responsabilidade |
| --- | --- |
| `csv` | Intérprete RFC 4180, detección do separador, detección de cabeceira, reconto de filas omitidas. |
| `timecode` | `MM:SS` / `HH:MM:SS` ↔ segundos, duracións, o desprazamento dunha hora do EDL. |
| `clips` | `buildClip` e a busca do clip anterior/seguinte. |
| `text` | Busca sen distinguir maiúsculas e segmentos de resaltado (mínimo 2 caracteres). |
| `timeline` | Marcas da regra, xeometría dos bloques de clip, busca do imán. |
| `exporters` | `clipsToJson`, `clipsToEdl`. |
| `projectFormat` | Construción e lectura do sobre `.clpproj` e nomes de ficheiro. Sen E/S. |
| `aiPrompt`, `aiClips` | Prompt de Gemini e validación da resposta do modelo en clips. |
| `popover`, `tourSteps` | Colocación dos globos do tour e os datos dos seus pasos. |

### `src/stores/` (Pinia)

| Store | Contén |
| --- | --- |
| `project` | Liñas de transcrición, clips, selección, modo de edición, suxestións de IA, `demoActive`. |
| `media` | URL e metadatos do vídeo, estado de reprodución, subtítulos, clip anterior/seguinte, volume e silencio. |
| `search` | Termo de busca, coincidencias e a coincidencia actual. |
| `ui` | Lapela activa, modais (`ui.open(name, payload)`), avisos, `navigateToLine`, `ui.confirm()`, paso do tour, `updateReady`, `savedAt`. |

### `src/services/` (efectos secundarios)

| Servizo | Responsabilidade |
| --- | --- |
| `persistence` | Gardado automático no almacenamento local e restauración. |
| `importCsv`, `dropRouter` | Importación de CSV; enrutado dun ficheiro solto segundo o seu tipo. |
| `exportClips`, `download` | Exportación JSON/EDL e descargas de ficheiros. |
| `projectFile` | Gardar/abrir `.clpproj`, gzip. |
| `videoPicker`, `handleStore` | Selector da File System Access API e o handle lembrado en IndexedDB. |
| `aiClient`, `aiSuggest` | Petición a Gemini con reintentos; fluxo de suxestións e axustes. |
| `demo` | O proxecto de demostración e o inicio/saída do tour. |
| `pwa` | Rexistro do service worker e aviso de actualización. |
| `volumeStorage` | Persistencia do volume e do silencio. |

### `src/composables/`

`useRowWindow` (filas da transcrición con xanela), `useTimelineScrub`, `useTimelineZoom`, `useAudioOutputs`, `useFilePicker`, `useFileDrop` (a única zona de soltar de toda a app, en `App.vue`) e `useTourProgress`.

### `src/components/`

`editor/`, `preview/` e `modals/` conteñen a interface de cada función, xunto á cabeceira, o pé, os avisos, a capa de soltar, o banner da demo, a capa do tour e o aviso de pantalla estreita.

## Decisións de deseño clave

- **Arrays inmutables.** Os arrays dos stores (`transcriptions`, `clips`, `selected`, `suggestions`) son `shallowRef` que se **substitúen, nunca se mutan**. As transcricións grandes son baratas de seguir e os watchers dispáranse de forma previsible.
- **Unha liña pertence a un só clip.** `usedIndexSet` derívase de todos os clips agás o que se está editando, e tanto a selección individual como a de rango saltan esas liñas.
- **Táboa con xanela.** `useRowWindow` debuxa só as filas próximas á zona visible para que miles de liñas se desprazen con fluidez.
- **Ambas lapelas permanecen montadas** e superpostas (a inactiva está `inert` e atenuada), de modo que o vídeo e o desprazamento da táboa sobreviven ao cambiar de lapela e Preview nunca se reconstrúe.
- **As confirmacións modais son promesas.** `ui.confirm()` resólvese cando o usuario responde, o que mantén lineais os fluxos destrutivos. Abrir calquera outro modal rexeita unha confirmación pendente.
- **O gardado automático comeza tarde.** `startPersistence()` execútase só tras resolver o aviso de inicio. Un gardado anterior sobrescribiría a sesión gardada cunha baleira.
- **Privacidade local primeiro.** A CSP das compilacións de produción só permite rede cara a `'self'` e `generativelanguage.googleapis.com`.
- **Nomes de campos de datos en español** (`inicio`, `fin`, `transcripcion`) mantéñense de propósito para que os ficheiros de versións anteriores sigan funcionando.

## Incorporación e tour

O primeiro uso abre o diálogo de benvida (marca `clipperino_welcomed`). O tour **é** a demo: `TourOverlay` segue os atributos `data-tour` e avanza cando `useTourProgress` detecta a acción `until` do paso, lida do estado dos stores ou de `ui.signal(name)` (`range`, `export`, `skip`, `clipBlock`, `scrub`, `keySeek`, `volume`, `zoom`). O `before` de cada paso reconstrúe o estado que necesita, así que Atrás e Saltar funcionan desde calquera punto, e un paso cuxo `requires` se perdeu (un diálogo cancelado) retrocede.
