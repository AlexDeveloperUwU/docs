---
title: Clipperino
description: Unha ferramenta de navegador que converte transcricións con marcas de tempo en clips con nome, os previsualiza co teu vídeo e os exporta a JSON ou EDL.
---

## Que é Clipperino?

Clipperino é unha aplicación web para sacar clips dunha gravación longa. Importas unha **transcrición con marcas de tempo** (un CSV), seleccionas as liñas que che interesan, agrúpaas en **clips con nome**, compróbaas co teu **vídeo local** nunha liña de tempo interactiva e **expórtaas** a JSON ou a un EDL para DaVinci Resolve.

Todo execútase no teu navegador. A transcrición e o vídeo non saen do teu equipo (a única excepción é a función opcional de [suxestións con IA](/gl/clipperino/guide/ai/), que envía o texto da transcrición a Google cando o pides).

:::note[Interface en inglés]
A aplicación está en inglés, así que esta documentación nomea os botóns e as mensaxes tal e como aparecen en pantalla.
:::

![O editor de Clipperino cunha transcrición, unha selección e un clip gardado](/clipperino/clip-list.png)

## Características clave

- **Importación de CSV** cun botón ou arrastrando e soltando, con detección automática do separador (`,` ou `;`).
- **Táboa de transcrición con xanela de filas**, rápida con miles de liñas, con selección de rangos (`Shift` + clic) e busca.
- **Xestión de clips**: crea, reedita, renomea e elimina clips. Unha liña só pode pertencer a un clip.
- **Vista previa do vídeo** con liña de tempo de clips (zoom, arrastre con imán, clip anterior/seguinte), subtítulos, volume e selección de saída de audio.
- **Exportación** a JSON e a un EDL de marcadores de cores para DaVinci Resolve.
- **Ficheiros de proxecto**: garda e reabre toda a sesión nun ficheiro `.clpproj` comprimido.
- **Suxestións con IA** (opcional, coa túa propia clave de Gemini): unha lista curta de candidatos que revisas antes de quedar con eles.
- **Gardado automático** no navegador e unha **PWA** instalable que funciona sen conexión.
- **Tour interactivo** sobre un proxecto de demostración incluído.

## Inicio rápido

1. Abre Clipperino e preme **Import CSV** (ou solta un ficheiro `.csv` na páxina). Consulta o [formato CSV](/gl/clipperino/guide/csv-format/).
2. Na lapela **Editor**, fai clic nas liñas para seleccionalas. `Shift` + clic selecciona un rango.
3. Preme **Add Clip**, pónlle nome e gárdao.
4. Abre a lapela **Preview**, preme **Load Video** e escolle o vídeo que corresponde á transcrición.
5. Preme **JSON** ou **EDL** no panel *Created Clips* para descargar os teus clips.

:::tip[É a túa primeira vez?]
Preme **Demo Project** na cabeceira (ou **Take the interactive tour** no diálogo de benvida) para probar todas as funcións nun proxecto preparado antes de usar os teus ficheiros.
:::

## Seguintes pasos

| Quero... | Le |
| --- | --- |
| Comezar, instalar a app, probar a demo | [Primeiros pasos](/gl/clipperino/guide/getting-started/) |
| Preparar o meu ficheiro de transcrición | [Formato CSV](/gl/clipperino/guide/csv-format/) |
| Crear e editar clips | [Editor](/gl/clipperino/guide/editor/) |
| Obter candidatos cun modelo de IA | [Suxestións con IA](/gl/clipperino/guide/ai/) |
| Ver os meus clips nunha liña de tempo | [Vista previa](/gl/clipperino/guide/preview/) |
| Escoller onde soa o audio | [Audio](/gl/clipperino/guide/audio/) |
| Descargar clips ou gardar o meu traballo | [Exportar e proxectos](/gl/clipperino/guide/export/) |
| Resolver un problema | [Solución de problemas](/gl/clipperino/guide/troubleshooting/) |
| Entender como está feito | [Referencia técnica](/gl/clipperino/technical/architecture/) |

## Compatibilidade con navegadores

Clipperino funciona nos navegadores baseados en Chromium actuais (Chrome, Edge) e degrada con elegancia no resto. Algunhas comodidades requiren Chromium:

- Lembrar o teu ficheiro de vídeo entre sesións (File System Access API).
- Escoller o dispositivo de saída de audio (`setSinkId`).

A aplicación está pensada para tabletas e pantallas maiores. Por debaixo de 700 px de ancho mostra un aviso.

## Autor

- [@AlexDeveloperUwU](https://www.github.com/AlexDeveloperUwU)
