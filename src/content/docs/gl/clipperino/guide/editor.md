---
title: Editor
description: Selecciona liñas da transcrición, crea clips con nome, edítaos despois, busca na transcrición e xestiona a túa sesión.
---

A lapela **Editor** é onde se crean os clips. Ten tres zonas:

- **Transcripts** (arriba á esquerda): a táboa completa da transcrición con busca.
- **Current Selection** (abaixo á esquerda): as liñas que tes seleccionadas agora mesmo.
- **Created Clips** (dereita): os teus clips gardados, as suxestións de IA e os botóns de exportación.

![A lapela Editor cunha transcrición, unha selección e clips gardados](/clipperino/clip-list.png)

## Seleccionar liñas

| Acción | Resultado |
| --- | --- |
| Clic nunha fila (ou no seu botón **Select**) | Alterna esa liña na selección. |
| `Shift` + clic noutra fila | Selecciona todas as liñas libres entre a última liña na que fixeches clic e esta. Un aviso indica cantas liñas se engadiron. |
| **Remove** en *Current Selection* | Quita unha soa liña da selección. |
| **Clear All** en *Current Selection* | Baleira a selección (e sae do modo de edición de clip). |

As filas seleccionadas resáltanse e o seu botón pasa a **Selected**. As liñas que xa pertencen a un clip mostran **Used** e non se poden seleccionar, así que **dous clips nunca comparten unha liña**. Facer clic mentres resaltas texto co rato non alterna a fila, polo que aínda podes copiar texto da táboa.

![Liñas seleccionadas na transcrición](/clipperino/editor-selection.png)

A táboa só debuxa as filas próximas á zona visible, así que as transcricións con miles de liñas seguen sendo fluídas. Usa os botóns **Scroll to Top** e **Scroll to Bottom** da cabeceira da táboa para saltar aos extremos. A app tamén lembra a última liña na que traballaches e volve a ela ao restaurar unha sesión.

## Crear un clip

1. Selecciona unha ou máis liñas.
2. Preme **Add Clip** en *Current Selection*. Sen nada seleccionado aparece a mensaxe *"Select at least one transcript to create a clip"*.
3. Escribe un nome no diálogo **Name Clip** e preme `Enter` (ou **Save Clip**). O diálogo indica cantas liñas terá o clip.

![O diálogo Name Clip](/clipperino/name-clip.png)

O novo clip aparece en **Created Clips** con:

- as súas horas de **inicio** e **fin**,
- a súa **duración**,
- o texto da súa primeira liña,
- o seu número de liñas e o seu número de orde (`#1`, `#2`, ...).

Un nome en branco convértese en **Untitled Clip**.

:::note[Como se calculan as horas dun clip]
Un clip comeza na hora de inicio da **primeira** liña seleccionada e remata na hora de fin da **última** (segundo a súa posición na transcrición, non a orde en que fixeches clic). O clip conserva só as liñas que seleccionaches, pero o seu inicio e o seu fin abarcan todo o que hai entre elas. Selecciona liñas contiguas salvo que queiras saltar algunhas de propósito.
:::

## Editar, renomear e eliminar clips

Cada tarxeta de clip ten tres botóns na esquina superior dereita:

| Botón | Título | Que fai |
| --- | --- | --- |
| Lapis con folla | **Edit Content** | Carga as liñas do clip en *Current Selection*, desprázase á súa primeira liña e marca a tarxeta como **Editing**. Engade ou quita liñas, preme **Update Clip** (cambia a etiqueta do botón) e confirma o nome. |
| Lapis | **Rename** | Abre un diálogo para cambiar o nome. Non se admite un nome baleiro. |
| X | **Delete** | Pide confirmación, elimina o clip e libera as súas liñas. |

Mentres editas un clip, as súas propias liñas trátanse como libres para que poidas recolocalas. Baleirar a selección cancela o modo de edición sen modificar o clip.

## Buscar

Escribe na caixa **Search...** da cabeceira da táboa.

- A busca comeza a partir de **2 caracteres**, tras unha breve pausa (300 ms).
- Non distingue **maiúsculas de minúsculas** e atopa o texto en calquera parte dunha liña.
- As liñas coincidentes tínguense e o texto atopado resáltase.
- O contador mostra o resultado actual e o total (`3/12`).
- `Enter` ou a frecha cara abaixo salta ao seguinte resultado; a frecha cara arriba vai ao anterior. `Esc` ou a X borra a busca.

![Buscar na transcrición](/clipperino/search.png)

## Borrar todo

**Clear Data** (cabeceira, lapela Editor) elimina a transcrición, a selección e todos os clips tras unha confirmación. Non se pode desfacer. **Non** elimina a túa clave de IA nin o teu axuste de volume. Consulta [Almacenamento](/gl/clipperino/technical/storage/).

## Resumo de teclado e rato

| Onde | Entrada | Acción |
| --- | --- | --- |
| Táboa de transcrición | Clic | Alterna unha liña. |
| Táboa de transcrición | `Shift` + clic | Selecciona un rango. |
| Caixa de busca | `Enter` | Seguinte resultado. |
| Caixa de busca | `Esc` | Borra a busca. |
| Diálogos de nome e renomear | `Enter` | Gardar. |
| Calquera diálogo | `Esc` ou clic fóra do diálogo | Pechar (o diálogo *Welcome back* debe responderse). |

Os atallos da lapela Preview están en [Vista previa](/gl/clipperino/guide/preview/#atallos-de-teclado).

## Diálogo de axuda

O **?** xunto a **Editor** abre un recordatorio de catro pasos deste fluxo e unha ligazón ao tour interactivo.

![O diálogo de axuda do Editor](/clipperino/help-editor.png)
