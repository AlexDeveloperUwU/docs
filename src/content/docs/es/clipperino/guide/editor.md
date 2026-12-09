---
title: Editor
description: Selecciona líneas de la transcripción, crea clips con nombre, edítalos después, busca en la transcripción y gestiona tu sesión.
---

La pestaña **Editor** es donde se crean los clips. Tiene tres zonas:

- **Transcripts** (arriba a la izquierda): la tabla completa de la transcripción con búsqueda.
- **Current Selection** (abajo a la izquierda): las líneas que tienes seleccionadas ahora mismo.
- **Created Clips** (derecha): tus clips guardados, las sugerencias de IA y los botones de exportación.

![La pestaña Editor con una transcripción, una selección y clips guardados](/clipperino/clip-list.png)

## Seleccionar líneas

| Acción | Resultado |
| --- | --- |
| Clic en una fila (o en su botón **Select**) | Alterna esa línea en la selección. |
| `Shift` + clic en otra fila | Selecciona todas las líneas libres entre la última línea en la que hiciste clic y esta. Un aviso indica cuántas líneas se añadieron. |
| **Remove** en *Current Selection* | Quita una sola línea de la selección. |
| **Clear All** en *Current Selection* | Vacía la selección (y sale del modo de edición de clip). |

Las filas seleccionadas se resaltan y su botón pasa a **Selected**. Las líneas que ya pertenecen a un clip muestran **Used** y no se pueden seleccionar, así que **dos clips nunca comparten una línea**. Hacer clic mientras resaltas texto con el ratón no alterna la fila, por lo que aún puedes copiar texto de la tabla.

![Líneas seleccionadas en la transcripción](/clipperino/editor-selection.png)

La tabla solo dibuja las filas cercanas a la zona visible, así que las transcripciones con miles de líneas siguen siendo fluidas. Usa los botones **Scroll to Top** y **Scroll to Bottom** de la cabecera de la tabla para saltar a los extremos. La app también recuerda la última línea en la que trabajaste y vuelve a ella al restaurar una sesión.

## Crear un clip

1. Selecciona una o más líneas.
2. Pulsa **Add Clip** en *Current Selection*. Sin nada seleccionado aparece el mensaje *"Select at least one transcript to create a clip"*.
3. Escribe un nombre en el diálogo **Name Clip** y pulsa `Enter` (o **Save Clip**). El diálogo indica cuántas líneas tendrá el clip.

![El diálogo Name Clip](/clipperino/name-clip.png)

El nuevo clip aparece en **Created Clips** con:

- sus horas de **inicio** y **fin**,
- su **duración**,
- el texto de su primera línea,
- su número de líneas y su número de orden (`#1`, `#2`, ...).

Un nombre en blanco se convierte en **Untitled Clip**.

:::note[Cómo se calculan las horas de un clip]
Un clip empieza en la hora de inicio de la **primera** línea seleccionada y termina en la hora de fin de la **última** (según su posición en la transcripción, no el orden en que hiciste clic). El clip conserva solo las líneas que seleccionaste, pero su inicio y su fin abarcan todo lo que hay entre ellas. Selecciona líneas contiguas salvo que quieras saltarte algunas a propósito.
:::

## Editar, renombrar y eliminar clips

Cada tarjeta de clip tiene tres botones en la esquina superior derecha:

| Botón | Título | Qué hace |
| --- | --- | --- |
| Lápiz con hoja | **Edit Content** | Carga las líneas del clip en *Current Selection*, se desplaza a su primera línea y marca la tarjeta como **Editing**. Añade o quita líneas, pulsa **Update Clip** (cambia la etiqueta del botón) y confirma el nombre. |
| Lápiz | **Rename** | Abre un diálogo para cambiar el nombre. No se admite un nombre vacío. |
| X | **Delete** | Pide confirmación, elimina el clip y libera sus líneas. |

Mientras editas un clip, sus propias líneas se tratan como libres para que puedas recolocarlas. Vaciar la selección cancela el modo de edición sin modificar el clip.

## Buscar

Escribe en el cuadro **Search...** de la cabecera de la tabla.

- La búsqueda empieza a partir de **2 caracteres**, tras una breve pausa (300 ms).
- No distingue **mayúsculas de minúsculas** y encuentra el texto en cualquier parte de una línea.
- Las líneas coincidentes se tiñen y el texto encontrado se resalta.
- El contador muestra el resultado actual y el total (`3/12`).
- `Enter` o la flecha hacia abajo salta al siguiente resultado; la flecha hacia arriba va al anterior. `Esc` o la X borra la búsqueda.

![Buscar en la transcripción](/clipperino/search.png)

## Borrarlo todo

**Clear Data** (cabecera, pestaña Editor) elimina la transcripción, la selección y todos los clips tras una confirmación. No se puede deshacer. **No** elimina tu clave de IA ni tu ajuste de volumen. Consulta [Almacenamiento](/es/clipperino/technical/storage/).

## Resumen de teclado y ratón

| Dónde | Entrada | Acción |
| --- | --- | --- |
| Tabla de transcripción | Clic | Alterna una línea. |
| Tabla de transcripción | `Shift` + clic | Selecciona un rango. |
| Cuadro de búsqueda | `Enter` | Siguiente resultado. |
| Cuadro de búsqueda | `Esc` | Borra la búsqueda. |
| Diálogos de nombre y renombrar | `Enter` | Guardar. |
| Cualquier diálogo | `Esc` o clic fuera del diálogo | Cerrar (el diálogo *Welcome back* debe responderse). |

Los atajos de la pestaña Preview están en [Vista previa](/es/clipperino/guide/preview/#atajos-de-teclado).

## Diálogo de ayuda

El **?** junto a **Editor** abre un recordatorio de cuatro pasos de este flujo y un enlace al tour interactivo.

![El diálogo de ayuda del Editor](/clipperino/help-editor.png)
