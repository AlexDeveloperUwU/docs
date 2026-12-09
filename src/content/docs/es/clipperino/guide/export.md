---
title: Exportar y proyectos
description: Descarga tus clips como JSON o como EDL para DaVinci Resolve, y guarda toda tu sesión como archivo de proyecto .clpproj.
---

Clipperino ofrece dos formas de sacar tu trabajo de la app:

| Qué | Para | Dónde |
| --- | --- | --- |
| **JSON** o **EDL** | Usar tus clips en otras herramientas (scripts, editores de vídeo). | Los dos botones de la parte inferior de **Created Clips**. |
| **Archivo de proyecto** (`.clpproj`) | Guardar y reabrir toda tu sesión, llevarla a otro equipo o hacer una copia de seguridad. | **Save Project** / **Open Project** en la cabecera. |

Los dos botones de exportación están desactivados hasta que tengas al menos un clip.

## JSON

Pulsa **JSON** para descargar `clips.json`: una lista con formato legible y un objeto por clip, en el orden en que los creaste.

```json
[
  {
    "name": "Ghost in the house",
    "inicio": "00:00:09",
    "fin": "00:00:18",
    "duration": "00:00:09",
    "totalSeconds": 9,
    "transcriptions": [
      { "inicio": "00:00:09", "fin": "00:00:12", "transcripcion": "Okay first we need wood and lots of it" },
      { "inicio": "00:00:12", "fin": "00:00:15", "transcripcion": "Wait did you hear that noise behind me" },
      { "inicio": "00:00:15", "fin": "00:00:18", "transcripcion": "That was definitely not the cat" }
    ]
  }
]
```

| Campo | Significado |
| --- | --- |
| `name` | El nombre del clip. |
| `inicio` / `fin` | Hora de inicio y de fin, como en tu CSV (se mantienen los nombres en español para que los archivos sigan siendo compatibles con versiones anteriores de Clipperino). |
| `duration` | Duración como `HH:MM:SS`. |
| `totalSeconds` | Duración en segundos. |
| `transcriptions` | Las líneas seleccionadas: `inicio`, `fin` y `transcripcion` (el texto). |

Los datos internos (números de línea, hora de creación y detalles de IA como el modelo y el motivo) **no** se incluyen. Consulta la [referencia de formatos de datos](/es/clipperino/technical/data-formats/) para el esquema exacto.

## EDL (DaVinci Resolve)

Pulsa **EDL** para descargar `Timeline 1.edl`, una Edit Decision List de **marcadores de colores**, dos por clip: uno al inicio y otro al final.

```text
TITLE: Timeline 1
FCM: NON-DROP FRAME

001  001      V     C        01:00:09:00 01:00:09:01 01:00:09:00 01:00:09:01
Okay first we need wood and lots of it |C:ResolveColorBlue |M:Ghost in the house - Start |D:1

002  001      V     C        01:00:18:00 01:00:18:01 01:00:18:00 01:00:18:01
Okay first we need wood and lots of it |C:ResolveColorBlue |M:Ghost in the house - End |D:1
```

Cómo leerlo:

- Cada marcador es un **evento de un fotograma**. Es una lista de marcadores, no una lista de cortes: no contiene el vídeo ni divide tu material.
- El marcador se llama `<nombre del clip> - Start` o `<nombre del clip> - End` y su nota es la primera línea de texto del clip.
- Las horas se desplazan **una hora** (`00:00:09` pasa a `01:00:09:00`) porque las líneas de tiempo de Resolve empiezan en `01:00:00:00`. Los fotogramas son siempre `:00`.
- Los colores rotan entre 16 colores de marcador de Resolve (Blue, Cyan, Green, Yellow, Red, Pink, ...), uno por clip, de modo que los dos marcadores de un clip coinciden.

### Usarlo en DaVinci Resolve

1. Coloca tu vídeo en una línea de tiempo que empiece en `01:00:00:00` (el valor por defecto).
2. Elige **File > Import > Timeline Markers from EDL...** y selecciona el archivo.
3. Los inicios y finales de los clips aparecen como marcadores de colores en la línea de tiempo.

:::note[Premiere y otros editores]
El texto emergente de la app menciona Premiere. El archivo es un EDL estándar con colores de marcador al estilo de Resolve en los comentarios. Otros editores pueden leer los eventos, pero los colores y los nombres de marcador son convenciones de Resolve, y la importación en otros programas no se ha verificado.
:::

## Archivos de proyecto

Un **archivo de proyecto** guarda todo lo necesario para continuar más tarde o en otro equipo.

**Save Project** abre un diálogo con un nombre sugerido, `clipperino-<nombre del vídeo>-<fecha>`, y la extensión `.clpproj`. Los caracteres no válidos en nombres de archivo se sustituyen por `_`. Tu navegador descarga el archivo.

![El diálogo Save Project](/clipperino/save-project.png)

**Open Project** (o soltar un archivo `.clpproj` en la página) restaura la sesión. Si ya tienes trabajo abierto, se pide confirmación porque **sustituye tu transcripción, clips y selección actuales**. Después se abre la pestaña Editor y aparece un aviso *Project loaded*.

| Se guarda en el archivo | No se guarda |
| --- | --- |
| Transcripción, clips, selección actual, última línea vista | El **archivo de vídeo** (solo su nombre y duración) |
| Nombre y duración del vídeo | Las sugerencias de IA |
| | El volumen, la clave de IA y otros ajustes |

Tras abrir un proyecto, carga de nuevo el vídeo en la pestaña Preview. Clipperino lo comprueba con el nombre y la duración recordados. Consulta [Vista previa](/es/clipperino/guide/preview/#cargar-el-vídeo).

El archivo es un documento JSON comprimido con gzip (JSON plano en navegadores sin soporte de compresión), y los archivos de la versión 1 de Clipperino siguen abriéndose. Detalles en la [referencia de formatos de datos](/es/clipperino/technical/data-formats/#archivos-de-proyecto-clpproj).

:::tip[El guardado automático no es una copia de seguridad]
El guardado automático de la sesión vive en un navegador de un equipo y desaparece si borras los datos del sitio. Guarda un archivo `.clpproj` para todo lo que te importe.
:::
