---
title: Solución de problemas
description: Mensajes que puedes ver en Clipperino, qué significan y cómo solucionarlos, además de las limitaciones conocidas.
---

## Importar

| Mensaje o síntoma | Causa | Solución |
| --- | --- | --- |
| *Invalid file type. Please drop a CSV file.* | El nombre del archivo no acaba en `.csv`. | Renómbralo o exporta un CSV real. |
| *No valid rows found. Expected columns: start, end, text...* | Ninguna fila tiene tres columnas, una hora de fin no vacía y una hora de inicio como `00:01:05`. | Revisa el [formato CSV](/es/clipperino/guide/csv-format/). Asegúrate de que las horas van primero y el separador es `,` o `;`. |
| *N lines imported, M skipped* | A algunas filas les faltaba una columna o la hora de fin, o tenían una hora de inicio ilegible. | Abre el CSV y corrige esas filas, o ignóralo. |
| Todo el texto acaba en la columna equivocada | La primera línea contiene un separador distinto al del resto del archivo. | Haz que el archivo use un solo separador. Decide el primer `,` o `;` de la línea 1. |
| Las letras con tilde se ven mal | El archivo no está en UTF-8. | Guarda el CSV como UTF-8. |
| *Replace the transcript?* | Ya tienes una transcripción. | Confirma solo si quieres perder sus clips. |

## Vídeo

| Mensaje o síntoma | Causa | Solución |
| --- | --- | --- |
| *Wrong video: ... is ... long, but the transcript runs ...* | El vídeo dura más de 3 s menos que la transcripción. | Elige el vídeo a partir del cual se hizo la transcripción. |
| *... is shorter than the new transcript ... and was unloaded.* | Importaste una transcripción más larga con un vídeo más corto cargado. | Carga el vídeo correspondiente. |
| **Re-import Video** en lugar de **Load Video** | El proyecto recuerda un vídeo pero el navegador no puede conservar el archivo. | Púlsalo y elige de nuevo el mismo archivo. |
| *Could not open that video* | El archivo se movió o se denegó el permiso. | Elígelo de nuevo. |
| El vídeo aparece pero sin imagen o sin sonido | El navegador no admite el códec. | Conviértelo a `.mp4` H.264/AAC. |
| *Unsupported file. Drop a .csv transcript, a video or a .clpproj project.* | Soltaste otro tipo de archivo. | Suelta un `.csv`, un vídeo o un `.clpproj`. |

## Clips y editor

| Síntoma | Causa | Solución |
| --- | --- | --- |
| Una fila pone **Used** y no se puede seleccionar | Ya pertenece a un clip. | Edita o elimina ese clip para liberarla. |
| *Select at least one transcript to create a clip* | **Add Clip** con la selección vacía. | Selecciona líneas primero. |
| *Clip name cannot be empty* | Renombrar con un nombre en blanco. | Escribe un nombre. |
| La búsqueda no encuentra nada | Se escribieron menos de 2 caracteres. | Escribe al menos 2 caracteres. |

## Guardar y restaurar

| Mensaje o síntoma | Causa | Solución |
| --- | --- | --- |
| *Storage limit reached - recent changes are not being saved...* | El almacenamiento local del navegador está lleno. | Exporta tus clips y guarda un archivo `.clpproj`. Elimina otros datos del sitio si hace falta. |
| *Nothing to save yet - load a transcript or create clips* | **Save Project** con la sesión vacía. | Importa una transcripción primero. |
| *Error opening project file* / *Invalid or unrecognized project file* | El archivo está dañado o no es un proyecto de Clipperino. | Usa un archivo guardado por Clipperino. |
| Mi trabajo ha desaparecido al reabrir | Se borraron los datos del sitio, usaste otro navegador o una ventana privada, o elegiste **Start fresh**. | Usa archivos de proyecto como copia de seguridad. |
| La demo no conserva mis cambios | La demo nunca se guarda automáticamente. | Usa **Exit demo** y luego importa tus propios datos. |

## Sugerencias con IA

Consulta la tabla en [Sugerencias con IA](/es/clipperino/guide/ai/#cuando-algo-sale-mal). La causa más habitual de *Google refused the request* es una clave de API incorrecta o revocada.

## Audio

Consulta [Audio](/es/clipperino/guide/audio/#limitaciones). Elegir la salida requiere Chrome o Edge.

## Tamaño de pantalla y navegadores

- Clipperino está pensado para **tabletas y pantallas mayores**. Por debajo de 700 px de ancho muestra un aviso y el diseño no está optimizado para móviles.
- Usa un Chrome o Edge actual para tener todas las funciones. Otros navegadores funcionan pero no recuerdan el archivo de vídeo ni permiten cambiar la salida de audio.
- Si algo se comporta de forma extraña tras una actualización, pulsa **Update available** en el pie para no usar una versión antigua en caché.

## Limitaciones conocidas

- El EDL es una **lista de marcadores**, no una lista de cortes, y está pensado para DaVinci Resolve.
- Una línea solo puede pertenecer a un clip.
- Las sugerencias de IA se limitan a 10 líneas cada una y necesitan tu propia clave de Gemini.
- El guardado automático de la sesión pertenece a un solo navegador; usa archivos `.clpproj` para pasar de un equipo a otro.
