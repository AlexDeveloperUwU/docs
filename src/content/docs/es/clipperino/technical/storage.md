---
title: Almacenamiento
description: Qué almacenamiento del navegador usa Clipperino, qué claves escribe y qué elimina o conserva Clear Data.
---

Clipperino guarda los datos solo en tu navegador. No se envía nada a ningún servidor.

## Claves de almacenamiento local

Todas las claves empiezan por `clipperino_` (se mantienen de la versión 1 por compatibilidad).

| Clave | Contiene | Escrita por | La elimina Clear Data |
| --- | --- | --- | --- |
| `clipperino_transcriptions` | Líneas de transcripción (JSON) | `persistence` | Sí |
| `clipperino_clips` | Clips (JSON) | `persistence` | Sí |
| `clipperino_suggestions` | Sugerencias de IA pendientes; se elimina si no hay | `persistence` | Sí |
| `clipperino_selected` | Selección actual | `persistence` | Sí |
| `clipperino_video_meta` | Nombre y duración del vídeo (no el archivo) | `persistence` | Sí |
| `clipperino_last_viewed_line` | Última línea en la que trabajaste | `persistence` | Sí |
| `clipperino_json_clips` | Clave heredada de versiones anteriores | se elimina al borrar | Sí |
| `clipperino_welcomed` | Marca: el diálogo de bienvenida ya se mostró | `persistence` | **No** |
| `clipperino_volume` | `{ volume, muted }` | `volumeStorage` | **No** |
| `clipperino_ai` | `{ key, model, consented }` para las sugerencias de IA | `aiSuggest` | **No** |

Las tres últimas viven fuera de las claves de sesión a propósito, para que borrar tu trabajo no restablezca tus preferencias ni elimine tu clave de IA.

## IndexedDB

Una base de datos llamada `clipperino` (versión 1) con un único almacén de objetos, `handles`, guarda el `FileSystemFileHandle` de tu vídeo bajo la clave `video`. Existe solo en navegadores con la File System Access API y permite que **Re-import Video** reabra el archivo sin selector. Los fallos se ignoran en silencio. **Clear Video** borra el handle.

## Comportamiento del guardado automático

- Se escribe **300 ms** después del último cambio, y de nuevo en `pagehide` y cuando la pestaña pasa a estar oculta.
- Cada escritura reemplaza todas las claves de sesión juntas. Si una escritura falla, los valores anteriores se **restauran**; ante un error de cuota el usuario ve una vez *"Storage limit reached - recent changes are not being saved..."*.
- Cuando no hay transcripción, ni clips, ni vídeo, las claves de sesión se eliminan en lugar de escribirse.
- El **proyecto de demostración nunca se guarda automáticamente**.
- Al iniciar, si la transcripción, los clips o el vídeo tienen datos guardados, el diálogo *Welcome back* pregunta si cargarlos o descartarlos. El guardado automático empieza solo tras esa elección; si no, un guardado temprano sobrescribiría la sesión guardada con una vacía.
- Cada clave se interpreta por separado al restaurar, así que una clave corrupta no bloquea las demás.

## Caché del service worker

La PWA precachea los archivos de la app (`js`, `css`, `html`, `ico`, `png`, `svg`, `webmanifest` y `mp4`, lo que incluye el vídeo de demostración) con Workbox. El service worker usa `registerType: "prompt"`: una versión nueva espera hasta que el usuario pulsa **Update available** en el pie.

## Dónde acaba cada tipo de dato

| Dato | Memoria | Almacenamiento local | IndexedDB | Archivo de proyecto |
| --- | --- | --- | --- | --- |
| Transcripción, clips, selección | Sí | Sí | No | Sí |
| Sugerencias de IA | Sí | Sí | No | No |
| Archivo de vídeo | Sí (URL de objeto) | No | No | No |
| Nombre y duración del vídeo | Sí | Sí | No | Sí |
| Handle del archivo de vídeo | No | No | Sí | No |
| Volumen y silencio | Sí | Sí | No | No |
| Clave y modelo de IA | No (se leen bajo demanda) | Sí | No | No |
