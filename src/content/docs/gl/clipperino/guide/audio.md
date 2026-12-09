---
title: Audio
description: Volume, silencio e elección do dispositivo de saída de audio na lapela Preview, e as limitacións que convén coñecer.
---

Os controis de audio están no lado dereito da barra de transporte da lapela **Preview**.

![Controis de volume, silencio e dispositivo de saída](/clipperino/transport.png)

## Volume e silencio

- O **botón do altofalante** silencia e activa o son. A súa etiqueta alterna entre **Mute** e **Unmute**.
- O control deslizante **Volume** vai do 0 ao 100 % en pasos do 5 %. Co son silenciado, o control mostra 0.
- O teu volume e o estado de silencio **lémbranse entre visitas** no teu navegador (baixo `clipperino_volume`). Gárdanse á parte do teu proxecto, así que [Clear Data](/gl/clipperino/guide/editor/#borrar-todo) non os restablece e non forman parte dos ficheiros `.clpproj`.

## Escoller onde soa o audio

O despregable xunto ao control de volume é o selector **Audio output device**. Comeza en **Default Output** e lista os altofalantes e auriculares que ve o teu navegador.

1. Abre o despregable. A primeira vez, o navegador pode pedir **acceso ao micrófono**. É só para poder mostrar os *nomes* dos teus dispositivos; sen permiso, a lista mostra nomes xenéricos (**Speaker 1**, **Speaker 2**, ...). Clipperino non grava nada: abre o micrófono e péchao ao instante.
2. Escolle un dispositivo. Un aviso confirma **Audio output changed**.

É útil para monitorizar un clip con auriculares mentres un directo soa polos altofalantes, ou para enviar o audio da vista previa a un cable virtual.

## Limitacións

| Limitación | Detalles |
| --- | --- |
| **Só Chromium** | Cambiar a saída require `setSinkId`, dispoñible en Chrome e Edge. Noutros navegadores o despregable mostra **Not Supported** (sen API de dispositivos) ou un aviso di *"Audio output switching not supported in this browser"*. |
| **Os nomes requiren permiso** | Sen permiso de micrófono só obtés nomes xenéricos. Denegalo non rompe nada. |
| **A selección non se lembra** | O dispositivo escollido non se garda. Tras recargar, a reprodución volve comezar en **Default Output**. |
| **Só audio da vista previa** | Clipperino reproduce o vídeo que cargaches. Non exporta audio, e as exportacións de clips non conteñen audio. |
| **Sen audio na demo** | O vídeo de demostración incluído non ten pista de son. Carga o teu propio vídeo para probar o audio. |
| **Os códecs son os do navegador** | Se un vídeo se reproduce sen son ou non se reproduce, o seu códec de audio ou vídeo non é compatible co teu navegador (por exemplo, algúns ficheiros `.mkv`/`.avi`). Convérteo a `.mp4` H.264/AAC. |

:::note[Usar os clips para traballo de audio]
A exportación JSON dá o inicio, o fin e o texto de cada clip, e o EDL dá os timecodes dos marcadores. Consulta [Exportar e proxectos](/gl/clipperino/guide/export/).:::
