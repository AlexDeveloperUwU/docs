---
title: Audio
description: Volumen, silencio y elección del dispositivo de salida de audio en la pestaña Preview, y las limitaciones que conviene conocer.
---

Los controles de audio están en el lado derecho de la barra de transporte de la pestaña **Preview**.

![Controles de volumen, silencio y dispositivo de salida](/clipperino/transport.png)

## Volumen y silencio

- El **botón del altavoz** silencia y activa el sonido. Su etiqueta alterna entre **Mute** y **Unmute**.
- El control deslizante **Volume** va del 0 al 100 % en pasos del 5 %. Con el sonido silenciado, el control muestra 0.
- Tu volumen y el estado de silencio se **recuerdan entre visitas** en tu navegador (bajo `clipperino_volume`). Se guardan aparte de tu proyecto, así que [Clear Data](/es/clipperino/guide/editor/#borrarlo-todo) no los restablece y no forman parte de los archivos `.clpproj`.

## Elegir dónde suena el audio

El desplegable junto al control de volumen es el selector **Audio output device**. Empieza en **Default Output** y lista los altavoces y auriculares que ve tu navegador.

1. Abre el desplegable. La primera vez, el navegador puede pedir **acceso al micrófono**. Es solo para poder mostrar los *nombres* de tus dispositivos; sin permiso, la lista muestra nombres genéricos (**Speaker 1**, **Speaker 2**, ...). Clipperino no graba nada: abre el micrófono y lo cierra al instante.
2. Elige un dispositivo. Un aviso confirma **Audio output changed**.

Es útil para monitorizar un clip con auriculares mientras un directo suena por los altavoces, o para enviar el audio de la vista previa a un cable virtual.

## Limitaciones

| Limitación | Detalles |
| --- | --- |
| **Solo Chromium** | Cambiar la salida requiere `setSinkId`, disponible en Chrome y Edge. En otros navegadores el desplegable muestra **Not Supported** (sin API de dispositivos) o un aviso dice *"Audio output switching not supported in this browser"*. |
| **Los nombres requieren permiso** | Sin permiso de micrófono solo obtienes nombres genéricos. Denegarlo no rompe nada. |
| **La selección no se recuerda** | El dispositivo elegido no se guarda. Tras recargar, la reproducción vuelve a empezar en **Default Output**. |
| **Solo audio de la vista previa** | Clipperino reproduce el vídeo que cargaste. No exporta audio, y las exportaciones de clips no contienen audio. |
| **Sin audio en la demo** | El vídeo de demostración incluido no tiene pista de sonido. Carga tu propio vídeo para probar el audio. |
| **Los códecs son los del navegador** | Si un vídeo se reproduce sin sonido o no se reproduce, su códec de audio o vídeo no es compatible con tu navegador (por ejemplo, algunos archivos `.mkv`/`.avi`). Conviértelo a `.mp4` H.264/AAC. |

:::note[Usar los clips para trabajo de audio]
La exportación JSON te da el inicio, el fin y el texto de cada clip, y el EDL te da los timecodes de los marcadores. Consulta [Exportar y proyectos](/es/clipperino/guide/export/).:::
