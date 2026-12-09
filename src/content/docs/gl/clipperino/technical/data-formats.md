---
title: Formatos de datos
description: O modelo de datos de liñas, clips e suxestións, os formatos de exportación JSON e EDL, e o sobre do ficheiro de proxecto .clpproj.
---

## Modelo de datos

### Liña de transcrición

```js
{ inicio: "00:00:09", fin: "00:00:12", transcripcion: "Okay first we need wood" }
```

As horas gárdanse como as cadeas do CSV. O `index` (a posición na transcrición, desde 0) engádese cando se selecciona unha liña.

### Clip

Constrúese con `buildClip(lines, name, timestamp)` en `src/lib/clips.js`.

| Campo | Tipo | Notas |
| --- | --- | --- |
| `name` | string | Recortado; `"Untitled Clip"` se está en branco. |
| `inicio` | string | Inicio da **primeira** liña seleccionada (por `index`). |
| `fin` | string | Fin da **última** liña seleccionada. |
| `duration` | string | `HH:MM:SS`; os intervalos negativos limítanse a cero. |
| `totalSeconds` | number | Duración en segundos. |
| `lines` | number | Cantas liñas se seleccionaron. |
| `transcriptions` | array | As liñas seleccionadas, ordenadas por `index`, cada unha co seu `index`. |
| `timestamp` | string | Hora ISO de creación, achegada por quen chama (`lib` non ten reloxo). |

Os clips de IA engaden `origin: "ai"`, `model` e `reason`. `renameClip` consérvaos; `saveClip` reconstrúe o clip con `buildClip`, que os descarta, salvo cando as liñas dunha suxestión cargada non cambiaron.

### Suxestión

Un clip pendente coa mesma forma que un clip de IA. As suxestións viven en `project.suggestions` ata que se usan, se descartan ou se borran.

## Exportación JSON

`clipsToJson(clips)` devolve os clips con formato lexible e sangría de dous espazos, **sen campos internos**.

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

Non se exportan: `lines`, `timestamp`, o `index` das liñas nin os campos de IA `origin`, `model` e `reason`. `totalSeconds` vale `0` se falta. O ficheiro sérvese como `clips.json` (`application/json`).

## Exportación EDL

`clipsToEdl(clips)` devolve unha Edit Decision List de tipo marcadores (`Timeline 1.edl`, `text/plain`).

```text
TITLE: Timeline 1
FCM: NON-DROP FRAME

<n>  001      V     C        <in> <in+1f> <in> <in+1f>
<texto da primeira liña> |C:<cor de Resolve> |M:<nome do clip> - <Start|End> |D:1
```

- **Dous eventos por clip**: `Start` no `inicio` do clip e `End` no seu `fin`. Os eventos numéranse `001`, `002`, ... en todo o ficheiro.
- **Dun fotograma**: o punto de saída é o de entrada co campo de fotogramas en `01`.
- **Desprazamento dunha hora**: `timecodeToEdl` suma unha hora (`MM:SS` trátase como `00:MM:SS`) e escribe sempre `:00` fotogramas. Unha entrada que non se poida interpretar convértese en `01:00:00:00`.
- **Comentario**: o texto da primeira liña do clip, despois `|C:` cor, `|M:` nome do marcador e `|D:1` duración.
- **Cores**: rotan segundo o índice do clip entre 16 nomes: Blue, Cyan, Green, Yellow, Red, Pink, Purple, Fuchsia, Rose, Lavender, Sky, Mint, Lemon, Sand, Cocoa, Cream (cada un co prefixo `ResolveColor`).
- A lóxica de marcadores está adaptada de [Marker Converter de Enbyss](https://www.enbyss.com/tools/marker-converter).

## Ficheiros de proxecto (`.clpproj`)

Definidos en `src/lib/projectFormat.js` (sobre, sen E/S) e `src/services/projectFile.js` (gzip e xestión de ficheiros).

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
| `format` | Debe ser `clipperino-project`; calquera outro valor rexéitase como *Invalid or unrecognized project file*. |
| `schemaVersion` | Actualmente `1`. |
| `appVersion`, `savedAt` | Informativos. |
| `data` | A sesión. Os campos de tipo incorrecto ignóranse ao cargar. |

### Codificación

- Gárdase como **JSON comprimido con gzip** (`application/gzip`) cando existen `CompressionStream` e `DecompressionStream`; se non, como JSON plano (`application/json`).
- A lectura proba primeiro gzip e recorre a JSON plano, así que ambas formas ábrense en calquera sitio e os **ficheiros da versión 1 seguen sendo compatibles**.
- O nome do ficheiro é o texto do usuario sen caracteres de control, con `<>:"/\|?*` substituídos por `_`, recortado, limitado a 100 caracteres e coa extensión `.clpproj`. O nome suxerido é `clipperino-<nome base do vídeo>-<AAAA-MM-DD>` (nome do vídeo limpado a letras, díxitos, `-` e `_`, ata 60 caracteres).

### Que non contén un proxecto

O vídeo, as suxestións de IA, o volume e os axustes de IA. Abrir un proxecto descarga o vídeo cargado e restaura só o seu nome e duración para que a lapela Preview pida o ficheiro correspondente.
