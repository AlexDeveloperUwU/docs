---
title: Formato CSV
description: El archivo de transcripción que importa Clipperino, cómo se interpreta y cómo generar uno a partir de un vídeo.
---

## La versión corta

Una transcripción es un CSV con **tres columnas, en este orden**: hora de inicio, hora de fin y texto. Las horas van en formato `MM:SS` o `HH:MM:SS`.

```csv
Start,End,Transcript
00:00:00,00:00:05,Welcome to the video!
00:00:05,00:00:10,Today we are going to learn about...
```

Los **nombres de las columnas no importan**: se leen por posición. La fila de cabecera es opcional.

## Reglas de lectura

| Regla | Comportamiento |
| --- | --- |
| Columnas | Posicionales: inicio, fin, texto. Las columnas sobrantes se unen de nuevo al texto con el separador. |
| Separador | `,` o `;`. Se usa el que aparezca **primero en la primera línea** para todo el archivo, así que las comas dentro del texto no lo confunden. |
| Comillas | Comillas CSV estándar. Un campo entre comillas puede contener el separador, saltos de línea y comillas dobles (`""`). |
| Codificación | UTF-8. Se ignora una marca de orden de bytes al inicio del archivo. |
| Cabecera | Si la primera columna de la primera fila no empieza por una hora (dígitos, dos puntos, dígitos), la fila se trata como cabecera y se omite. |
| Espacios | Los campos sin comillas se recortan. |
| Forma de la hora | La columna de inicio debe empezar por `dígitos:dígitos` (por ejemplo `01:05` o `00:01:05`). La de fin solo tiene que no estar vacía. |

### Filas que se omiten

Una fila se omite, y se cuenta en el mensaje de importación, cuando:

- tiene menos de tres columnas,
- tiene la hora de fin vacía, o
- su hora de inicio no empieza por `dígitos:dígitos`.

El resultado se muestra en un aviso: **"N lines imported"**, o **"N lines imported, M skipped"**.

Si **ninguna fila es válida**, no se importa nada, tu transcripción actual no se toca y el aviso explica la forma esperada: *"No valid rows found. Expected columns: start, end, text (e.g. 00:01:05,00:01:09,Hello)."*

:::caution[Usa formatos de hora coherentes]
Clipperino convierte las horas a segundos para la línea de tiempo, los botones de clip anterior/siguiente y las exportaciones. Usa `MM:SS` o `HH:MM:SS` en todo el archivo. Una hora que no pueda leer cuenta como `0`.
:::

## Importar

Usa el botón **Import CSV**, el botón **Import** del editor vacío o suelta el archivo en cualquier parte de la página.

- Solo se aceptan archivos cuyo nombre acabe en `.csv`. Cualquier otro muestra *"Invalid file type. Please drop a CSV file."*
- Si ya hay una transcripción abierta, Clipperino pide confirmación: importar **sustituye la transcripción y elimina sus clips**, porque sus números de línea dejarían de coincidir.

![Una transcripción importada en el editor](/clipperino/editor-imported.png)

## Generar una transcripción

Si solo tienes un vídeo, usa el cuaderno de Colab enlazado desde el editor vacío (**Create from video**). Está en el repositorio como [`utils/Clipperino_Transcript.ipynb`](https://github.com/AlexDeveloperUwU/clipperino/blob/main/utils/Clipperino_Transcript.ipynb) y:

1. descarga el audio del vídeo,
2. lo normaliza y lo transcribe con Whisper large-v3 en un entorno con GPU,
3. filtra los bucles alucinados, divide los segmentos largos en filas cortas y reintenta los silencios largos,
4. genera un `transcript.csv` listo para importar.

Ábrelo en Colab, elige un entorno con **GPU T4** y sigue los pasos de su primera celda.

:::tip[Las filas cortas funcionan mejor]
Filas de una frase corta (unos pocos segundos) te dan un control preciso al seleccionar un clip. Las filas muy largas te obligan a coger la fila entera.
:::

## Hacer coincidir la transcripción con el vídeo

El vídeo debe durar aproximadamente lo que indica la última hora de fin de la transcripción. Clipperino rechaza un vídeo que sea más de 3 segundos más corto, para detectar un archivo equivocado. Consulta [Vista previa](/es/clipperino/guide/preview/#cargar-el-vídeo).
