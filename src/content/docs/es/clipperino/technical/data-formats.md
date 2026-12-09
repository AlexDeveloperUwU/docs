---
title: Formatos de datos
description: El modelo de datos de líneas, clips y sugerencias, los formatos de exportación JSON y EDL, y el sobre del archivo de proyecto .clpproj.
---

## Modelo de datos

### Línea de transcripción

```js
{ inicio: "00:00:09", fin: "00:00:12", transcripcion: "Okay first we need wood" }
```

Las horas se guardan como las cadenas del CSV. El `index` (la posición en la transcripción, desde 0) se añade cuando se selecciona una línea.

### Clip

Se construye con `buildClip(lines, name, timestamp)` en `src/lib/clips.js`.

| Campo | Tipo | Notas |
| --- | --- | --- |
| `name` | string | Recortado; `"Untitled Clip"` si está en blanco. |
| `inicio` | string | Inicio de la **primera** línea seleccionada (por `index`). |
| `fin` | string | Fin de la **última** línea seleccionada. |
| `duration` | string | `HH:MM:SS`; los intervalos negativos se limitan a cero. |
| `totalSeconds` | number | Duración en segundos. |
| `lines` | number | Cuántas líneas se seleccionaron. |
| `transcriptions` | array | Las líneas seleccionadas, ordenadas por `index`, cada una con su `index`. |
| `timestamp` | string | Hora ISO de creación, aportada por quien llama (`lib` no tiene reloj). |

Los clips de IA añaden `origin: "ai"`, `model` y `reason`. `renameClip` los conserva; `saveClip` reconstruye el clip con `buildClip`, que los descarta, salvo cuando las líneas de una sugerencia cargada no han cambiado.

### Sugerencia

Un clip pendiente con la misma forma que un clip de IA. Las sugerencias viven en `project.suggestions` hasta que se usan, se descartan o se borran.

## Exportación JSON

`clipsToJson(clips)` devuelve los clips con formato legible y sangría de dos espacios, **sin campos internos**.

```json
[
  {
    "name": "string",
    "inicio": "HH:MM:SS",
    "fin": "HH:MM:SS",
    "duration": "HH:MM:SS",
    "totalSeconds": 0,
    "transcriptions": [
      { "inicio": "HH:MM:SS", "fin": "HH:MM:SS", "transcripcion": "string" }
    ]
  }
]
```

No se exportan: `lines`, `timestamp`, el `index` de las líneas ni los campos de IA `origin`, `model` y `reason`. `totalSeconds` vale `0` si falta. El archivo se sirve como `clips.json` (`application/json`).

## Exportación EDL

`clipsToEdl(clips)` devuelve una Edit Decision List de tipo marcadores (`Timeline 1.edl`, `text/plain`).

```text
TITLE: Timeline 1
FCM: NON-DROP FRAME

<n>  001      V     C        <in> <in+1f> <in> <in+1f>
<texto de la primera línea> |C:<color de Resolve> |M:<nombre del clip> - <Start|End> |D:1
```

- **Dos eventos por clip**: `Start` en el `inicio` del clip y `End` en su `fin`. Los eventos se numeran `001`, `002`, ... en todo el archivo.
- **De un fotograma**: el punto de salida es el de entrada con el campo de fotogramas en `01`.
- **Desplazamiento de una hora**: `timecodeToEdl` suma una hora (`MM:SS` se trata como `00:MM:SS`) y escribe siempre `:00` fotogramas. Una entrada que no se pueda interpretar se convierte en `01:00:00:00`.
- **Comentario**: el texto de la primera línea del clip, luego `|C:` color, `|M:` nombre del marcador y `|D:1` duración.
- **Colores**: rotan según el índice del clip entre 16 nombres: Blue, Cyan, Green, Yellow, Red, Pink, Purple, Fuchsia, Rose, Lavender, Sky, Mint, Lemon, Sand, Cocoa, Cream (cada uno con el prefijo `ResolveColor`).
- La lógica de marcadores está adaptada de [Marker Converter de Enbyss](https://www.enbyss.com/tools/marker-converter).

## Archivos de proyecto (`.clpproj`)

Definidos en `src/lib/projectFormat.js` (sobre, sin E/S) y `src/services/projectFile.js` (gzip y gestión de archivos).

### Sobre

```json
{
  "format": "clipperino-project",
  "schemaVersion": 1,
  "appVersion": "2.6.0",
  "savedAt": "2026-12-09T20:00:00.000Z",
  "data": {
    "transcriptions": [],
    "clips": [],
    "selectedTranscriptions": [],
    "videoMetadata": { "name": "stream.mp4", "duration": 2530.4 },
    "lastViewedLineIndex": 12
  }
}
```

| Campo | Notas |
| --- | --- |
| `format` | Debe ser `clipperino-project`; cualquier otro valor se rechaza como *Invalid or unrecognized project file*. |
| `schemaVersion` | Actualmente `1`. |
| `appVersion`, `savedAt` | Informativos. |
| `data` | La sesión. Los campos de tipo incorrecto se ignoran al cargar. |

### Codificación

- Se guarda como **JSON comprimido con gzip** (`application/gzip`) cuando existen `CompressionStream` y `DecompressionStream`; si no, como JSON plano (`application/json`).
- La lectura prueba primero gzip y recurre a JSON plano, así que ambas formas se abren en cualquier sitio y los **archivos de la versión 1 siguen siendo compatibles**.
- El nombre del archivo es el texto del usuario sin caracteres de control, con `<>:"/\|?*` sustituidos por `_`, recortado, limitado a 100 caracteres y con la extensión `.clpproj`. El nombre sugerido es `clipperino-<nombre base del vídeo>-<AAAA-MM-DD>` (nombre del vídeo limpiado a letras, dígitos, `-` y `_`, hasta 60 caracteres).

### Qué no contiene un proyecto

El vídeo, las sugerencias de IA, el volumen y los ajustes de IA. Abrir un proyecto descarga el vídeo cargado y restaura solo su nombre y duración para que la pestaña Preview pida el archivo correspondiente.
