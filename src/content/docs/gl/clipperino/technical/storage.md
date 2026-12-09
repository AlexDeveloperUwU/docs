---
title: Almacenamento
description: Que almacenamento do navegador usa Clipperino, que claves escribe e que elimina ou conserva Clear Data.
---

Clipperino garda os datos só no teu navegador. Non se envía nada a ningún servidor.

## Claves de almacenamento local

Todas as claves comezan por `clipperino_` (mantéñense da versión 1 por compatibilidade).

| Clave | Contén | Escrita por | A elimina Clear Data |
| --- | --- | --- | --- |
| `clipperino_transcriptions` | Liñas de transcrición (JSON) | `persistence` | Si |
| `clipperino_clips` | Clips (JSON) | `persistence` | Si |
| `clipperino_suggestions` | Suxestións de IA pendentes; elimínase se non hai | `persistence` | Si |
| `clipperino_selected` | Selección actual | `persistence` | Si |
| `clipperino_video_meta` | Nome e duración do vídeo (non o ficheiro) | `persistence` | Si |
| `clipperino_last_viewed_line` | Última liña na que traballaches | `persistence` | Si |
| `clipperino_json_clips` | Clave herdada de versións anteriores | elimínase ao borrar | Si |
| `clipperino_welcomed` | Marca: o diálogo de benvida xa se mostrou | `persistence` | **Non** |
| `clipperino_volume` | `{ volume, muted }` | `volumeStorage` | **Non** |
| `clipperino_ai` | `{ key, model, consented }` para as suxestións de IA | `aiSuggest` | **Non** |

As tres últimas viven fóra das claves de sesión de propósito, para que borrar o teu traballo non restableza as túas preferencias nin elimine a túa clave de IA.

## IndexedDB

Unha base de datos chamada `clipperino` (versión 1) cun único almacén de obxectos, `handles`, garda o `FileSystemFileHandle` do teu vídeo baixo a clave `video`. Existe só en navegadores coa File System Access API e permite que **Re-import Video** reabra o ficheiro sen selector. Os fallos ignóranse en silencio. **Clear Video** borra o handle.

## Comportamento do gardado automático

- Escríbese **300 ms** despois do último cambio, e de novo en `pagehide` e cando a lapela pasa a estar oculta.
- Cada escritura substitúe todas as claves de sesión xuntas. Se unha escritura falla, os valores anteriores **restáuranse**; ante un erro de cota o usuario ve unha vez *"Storage limit reached - recent changes are not being saved..."*.
- Cando non hai transcrición, nin clips, nin vídeo, as claves de sesión elimínanse en lugar de escribirse.
- O **proxecto de demostración nunca se garda automaticamente**.
- Ao iniciar, se a transcrición, os clips ou o vídeo teñen datos gardados, o diálogo *Welcome back* pregunta se cargalos ou descartalos. O gardado automático comeza só tras esa elección; se non, un gardado temperán sobrescribiría a sesión gardada cunha baleira.
- Cada clave interprétase por separado ao restaurar, así que unha clave corrupta non bloquea as demais.

## Caché do service worker

A PWA precachea os ficheiros da app (`js`, `css`, `html`, `ico`, `png`, `svg`, `webmanifest` e `mp4`, o que inclúe o vídeo de demostración) con Workbox. O service worker usa `registerType: "prompt"`: unha versión nova agarda ata que o usuario preme **Update available** no pé.

## Onde remata cada tipo de dato

| Dato | Memoria | Almacenamento local | IndexedDB | Ficheiro de proxecto |
| --- | --- | --- | --- | --- |
| Transcrición, clips, selección | Si | Si | Non | Si |
| Suxestións de IA | Si | Si | Non | Non |
| Ficheiro de vídeo | Si (URL de obxecto) | Non | Non | Non |
| Nome e duración do vídeo | Si | Si | Non | Si |
| Handle do ficheiro de vídeo | Non | Non | Si | Non |
| Volume e silencio | Si | Si | Non | Non |
| Clave e modelo de IA | Non (lense baixo demanda) | Si | Non | Non |
