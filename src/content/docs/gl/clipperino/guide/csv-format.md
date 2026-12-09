---
title: Formato CSV
description: O ficheiro de transcrición que importa Clipperino, como se interpreta e como xerar un a partir dun vídeo.
---

## A versión curta

Unha transcrición é un CSV con **tres columnas, nesta orde**: hora de inicio, hora de fin e texto. As horas van en formato `MM:SS` ou `HH:MM:SS`.

```csv
Start,End,Transcript
00:00:00,00:00:05,Welcome to the video!
00:00:05,00:00:10,Today we are going to learn about...
```

Os **nomes das columnas non importan**: lense por posición. A fila de cabeceira é opcional.

## Regras de lectura

| Regra | Comportamento |
| --- | --- |
| Columnas | Posicionais: inicio, fin, texto. As columnas sobrantes únense de novo ao texto co separador. |
| Separador | `,` ou `;`. Úsase o que apareza **primeiro na primeira liña** para todo o ficheiro, así que as comas dentro do texto non o confunden. |
| Comiñas | Comiñas CSV estándar. Un campo entre comiñas pode conter o separador, saltos de liña e comiñas dobres (`""`). |
| Codificación | UTF-8. Ignórase unha marca de orde de bytes ao inicio do ficheiro. |
| Cabeceira | Se a primeira columna da primeira fila non comeza por unha hora (díxitos, dous puntos, díxitos), a fila trátase como cabeceira e omítese. |
| Espazos | Os campos sen comiñas recórtanse. |
| Forma da hora | A columna de inicio debe comezar por `díxitos:díxitos` (por exemplo `01:05` ou `00:01:05`). A de fin só ten que non estar baleira. |

### Filas que se omiten

Unha fila omítese, e cóntase na mensaxe de importación, cando:

- ten menos de tres columnas,
- ten a hora de fin baleira, ou
- a súa hora de inicio non comeza por `díxitos:díxitos`.

O resultado móstrase nun aviso: **"N lines imported"**, ou **"N lines imported, M skipped"**.

Se **ningunha fila é válida**, non se importa nada, a túa transcrición actual non se toca e o aviso explica a forma esperada: *"No valid rows found. Expected columns: start, end, text (e.g. 00:01:05,00:01:09,Hello)."*

:::caution[Usa formatos de hora coherentes]
Clipperino converte as horas a segundos para a liña de tempo, os botóns de clip anterior/seguinte e as exportacións. Usa `MM:SS` ou `HH:MM:SS` en todo o ficheiro. Unha hora que non poida ler conta como `0`.
:::

## Importar

Usa o botón **Import CSV**, o botón **Import** do editor baleiro ou solta o ficheiro en calquera parte da páxina.

- Só se aceptan ficheiros cuxo nome remate en `.csv`. Calquera outro mostra *"Invalid file type. Please drop a CSV file."*
- Se xa hai unha transcrición aberta, Clipperino pide confirmación: importar **substitúe a transcrición e elimina os seus clips**, porque os seus números de liña deixarían de coincidir.

![Unha transcrición importada no editor](/clipperino/editor-imported.png)

## Xerar unha transcrición

Se só tes un vídeo, usa o caderno de Colab ligado desde o editor baleiro (**Create from video**). Está no repositorio como [`utils/Clipperino_Transcript.ipynb`](https://github.com/AlexDeveloperUwU/clipperino/blob/main/utils/Clipperino_Transcript.ipynb) e:

1. descarga o audio do vídeo,
2. normalízao e transcríbeo con Whisper large-v3 nun entorno con GPU,
3. filtra os bucles alucinados, divide os segmentos longos en filas curtas e reintenta os silencios longos,
4. xera un `transcript.csv` listo para importar.

Ábreo en Colab, escolle un entorno con **GPU T4** e segue os pasos da súa primeira cela.

:::tip[As filas curtas funcionan mellor]
Filas dunha frase curta (uns poucos segundos) dan un control preciso ao seleccionar un clip. As filas moi longas obrígante a coller a fila enteira.
:::

## Facer coincidir a transcrición co vídeo

O vídeo debe durar aproximadamente o que indica a última hora de fin da transcrición. Clipperino rexeita un vídeo que sexa máis de 3 segundos máis curto, para detectar un ficheiro equivocado. Consulta [Vista previa](/gl/clipperino/guide/preview/#cargar-o-vídeo).
