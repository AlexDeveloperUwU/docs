---
title: Vista previa
description: Carga o teu vídeo, mira os teus clips nunha liña de tempo interactiva, arrastra con imán, salta entre clips e mostra subtítulos.
---

A lapela **Preview** comproba os teus clips co vídeo real. Non se sube nada: o vídeo reprodúcese directamente desde o teu disco.

![A lapela Preview co reprodutor de vídeo e a liña de tempo de clips](/clipperino/preview.png)

## Cargar o vídeo

Usa **Load Video** na cabeceira, ou solta un ficheiro de vídeo en calquera parte da páxina.

| Navegador | Comportamento |
| --- | --- |
| Chrome, Edge (File System Access API) | O selector ábrese no teu cartafol de vídeos e Clipperino **lembra o ficheiro**, así que ao restaurar unha sesión o botón pon **Re-import Video** e reabre o ficheiro cun clic. |
| Outros navegadores | Ábrese un diálogo de ficheiros normal cada vez. |

Tipos de vídeo aceptados: `.mp4`, `.m4v`, `.mov`, `.webm`, `.mkv`, `.avi` (e calquera cousa que o navegador indique como `video/*`). Que se reproduza depende dos códecs do teu navegador. Consulta [Solución de problemas](/gl/clipperino/guide/troubleshooting/).

Cando o vídeo está listo, un aviso indica o seu nome e duración, por exemplo *"Video loaded: stream.mp4 (00:42:10)"*.

### A comprobación de vídeo equivocado

Para evitar que emparelles unha transcrición co ficheiro equivocado, Clipperino compara duracións. Un vídeo que sexa **máis de 3 segundos máis curto** que a última hora de fin da transcrición rexéitase:

> Wrong video: short.mp4 is 00:05:00 long, but the transcript runs 00:42:10.

O vídeo anterior (se había) mantense cargado. A comprobación tamén funciona ao revés: se importas unha transcrición máis longa cun vídeo máis curto cargado, o vídeo descárgase.

Se un proxecto lembra o nome dun vídeo e cargas outro ficheiro, o aviso engade *"The saved video was ..."*.

**Clear Video** descarga o vídeo (tras confirmar) e esquece o ficheiro lembrado.

## Controis do reprodutor

![A barra de transporte](/clipperino/transport.png)

| Control | Que fai |
| --- | --- |
| Saltar atrás / saltar adiante | **Previous Clip** / **Next Clip**. Salta ao inicio do clip anterior ou seguinte (unha tolerancia de 0,5 s evita quedar atascado no clip no que estás). Sen clip anterior, *Previous* vai ao principio; sen seguinte aparece *"No more clips ahead"*. |
| Reproducir / pausar | **Play/Pause**. |
| **CC** | Activa ou desactiva os subtítulos. Mostran a liña da transcrición do momento actual para que leas o que se di. |
| Volume, saída | Consulta [Audio](/gl/clipperino/guide/audio/). |

### Atallos de teclado

Funcionan só na lapela Preview, e non mentres un campo de texto ten o foco.

| Tecla | Acción |
| --- | --- |
| `Space` | Reproducir / pausar (un botón co foco conserva o seu propio comportamento de `Space`). |
| `←` / `→` | Retroceder / avanzar 5 segundos. |

## A liña de tempo

A liña de tempo mostra todo o vídeo como unha regra con cada clip como un **bloque con nome**, o cursor de reprodución como unha liña vermella e a duración do vídeo arriba á dereita.

| Acción | Como |
| --- | --- |
| Saltar a un clip | Fai clic no seu bloque. Un aviso confirma *"Jumped to clip: name"*. |
| Arrastrar | Preme sobre a regra ou a liña de tempo e arrastra o cursor. |
| Imán | Ao arrastrar, o cursor **pégase aos bordos dos clips** e unha marca amarela **Snapped** indica cando ocorre. |
| Zoom | Botóns **Zoom In** / **Zoom Out**, ou escribe unha porcentaxe na caixa de zoom (do 10 % ata o máximo). A liña de tempo desprázase horizontalmente ao ampliar. |

Os bloques das [suxestións con IA](/gl/clipperino/guide/ai/) son descontinuos e violetas; ao facer clic nun previsualízase.

:::note[Alcance da liña de tempo]
A liña de tempo cobre o vídeo, ou a transcrición e os clips cando duran máis, así que funciona mesmo antes de cargar un vídeo. *"Import a transcript or load a video to see the timeline"* só aparece cando non hai ningún dos dous.
:::

## Diálogo de axuda

O **?** xunto a **Preview** resume estes pasos e liga co tour interactivo.

![O diálogo de axuda de Preview](/clipperino/help-preview.png)
