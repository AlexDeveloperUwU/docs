---
title: Solución de problemas
description: Mensaxes que podes ver en Clipperino, que significan e como solucionalas, ademais das limitacións coñecidas.
---

## Importar

| Mensaxe ou síntoma | Causa | Solución |
| --- | --- | --- |
| *Invalid file type. Please drop a CSV file.* | O nome do ficheiro non remata en `.csv`. | Renoméao ou exporta un CSV real. |
| *No valid rows found. Expected columns: start, end, text...* | Ningunha fila ten tres columnas, unha hora de fin non baleira e unha hora de inicio como `00:01:05`. | Revisa o [formato CSV](/gl/clipperino/guide/csv-format/). Asegúrate de que as horas van primeiro e o separador é `,` ou `;`. |
| *N lines imported, M skipped* | A algunhas filas faltáballes unha columna ou a hora de fin, ou tiñan unha hora de inicio ilexible. | Abre o CSV e corrixe esas filas, ou ignóraas. |
| Todo o texto remata na columna equivocada | A primeira liña contén un separador distinto ao do resto do ficheiro. | Fai que o ficheiro use un só separador. Decide o primeiro `,` ou `;` da liña 1. |
| As letras con til vense mal | O ficheiro non está en UTF-8. | Garda o CSV como UTF-8. |
| *Replace the transcript?* | Xa tes unha transcrición. | Confirma só se queres perder os seus clips. |

## Vídeo

| Mensaxe ou síntoma | Causa | Solución |
| --- | --- | --- |
| *Wrong video: ... is ... long, but the transcript runs ...* | O vídeo dura máis de 3 s menos que a transcrición. | Escolle o vídeo a partir do cal se fixo a transcrición. |
| *... is shorter than the new transcript ... and was unloaded.* | Importaches unha transcrición máis longa cun vídeo máis curto cargado. | Carga o vídeo correspondente. |
| **Re-import Video** en lugar de **Load Video** | O proxecto lembra un vídeo pero o navegador non pode conservar o ficheiro. | Preméo e escolle de novo o mesmo ficheiro. |
| *Could not open that video* | O ficheiro moveuse ou denegouse o permiso. | Escóllelo de novo. |
| O vídeo aparece pero sen imaxe ou sen son | O navegador non admite o códec. | Convérteo a `.mp4` H.264/AAC. |
| *Unsupported file. Drop a .csv transcript, a video or a .clpproj project.* | Soltaches outro tipo de ficheiro. | Solta un `.csv`, un vídeo ou un `.clpproj`. |

## Clips e editor

| Síntoma | Causa | Solución |
| --- | --- | --- |
| Unha fila pon **Used** e non se pode seleccionar | Xa pertence a un clip. | Edita ou elimina ese clip para liberala. |
| *Select at least one transcript to create a clip* | **Add Clip** coa selección baleira. | Selecciona liñas primeiro. |
| *Clip name cannot be empty* | Renomear cun nome en branco. | Escribe un nome. |
| A busca non atopa nada | Escribíronse menos de 2 caracteres. | Escribe polo menos 2 caracteres. |

## Gardar e restaurar

| Mensaxe ou síntoma | Causa | Solución |
| --- | --- | --- |
| *Storage limit reached - recent changes are not being saved...* | O almacenamento local do navegador está cheo. | Exporta os teus clips e garda un ficheiro `.clpproj`. Elimina outros datos do sitio se fai falta. |
| *Nothing to save yet - load a transcript or create clips* | **Save Project** coa sesión baleira. | Importa unha transcrición primeiro. |
| *Error opening project file* / *Invalid or unrecognized project file* | O ficheiro está danado ou non é un proxecto de Clipperino. | Usa un ficheiro gardado por Clipperino. |
| O meu traballo desapareceu ao reabrir | Borráronse os datos do sitio, usaches outro navegador ou unha xanela privada, ou escolliches **Start fresh**. | Usa ficheiros de proxecto como copia de seguranza. |
| A demo non conserva os meus cambios | A demo nunca se garda automaticamente. | Usa **Exit demo** e despois importa os teus propios datos. |

## Suxestións con IA

Consulta a táboa en [Suxestións con IA](/gl/clipperino/guide/ai/#cando-algo-sae-mal). A causa máis habitual de *Google refused the request* é unha clave de API incorrecta ou revogada.

## Audio

Consulta [Audio](/gl/clipperino/guide/audio/#limitacións). Escoller a saída require Chrome ou Edge.

## Tamaño de pantalla e navegadores

- Clipperino está pensado para **tabletas e pantallas maiores**. Por debaixo de 700 px de ancho mostra un aviso e o deseño non está optimizado para móbiles.
- Usa un Chrome ou Edge actual para ter todas as funcións. Outros navegadores funcionan pero non lembran o ficheiro de vídeo nin permiten cambiar a saída de audio.
- Se algo se comporta de forma estraña tras unha actualización, preme **Update available** no pé para non usar unha versión antiga en caché.

## Limitacións coñecidas

- O EDL é unha **lista de marcadores**, non unha lista de cortes, e está pensado para DaVinci Resolve.
- Unha liña só pode pertencer a un clip.
- As suxestións de IA limítanse a 10 liñas cada unha e necesitan a túa propia clave de Gemini.
- O gardado automático da sesión pertence a un só navegador; usa ficheiros `.clpproj` para pasar duns equipos a outros.
