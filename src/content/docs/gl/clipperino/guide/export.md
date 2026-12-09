---
title: Exportar e proxectos
description: Descarga os teus clips como JSON ou como EDL para DaVinci Resolve, e garda toda a túa sesión como ficheiro de proxecto .clpproj.
---

Clipperino ofrece dúas formas de sacar o teu traballo da app:

| Que | Para | Onde |
| --- | --- | --- |
| **JSON** ou **EDL** | Usar os teus clips noutras ferramentas (scripts, editores de vídeo). | Os dous botóns da parte inferior de **Created Clips**. |
| **Ficheiro de proxecto** (`.clpproj`) | Gardar e reabrir toda a túa sesión, levala a outro equipo ou facer unha copia de seguranza. | **Save Project** / **Open Project** na cabeceira. |

Os dous botóns de exportación están desactivados ata que teñas polo menos un clip.

## JSON

Preme **JSON** para descargar `clips.json`: unha lista con formato lexible e un obxecto por clip, na orde en que os creaches.

```json
[
  {
    "name": "Ghost in the house",
    "inicio": "00:00:09",
    "fin": "00:00:18",
    "duration": "00:00:09",
    "totalSeconds": 9,
    "transcriptions": [
      { "inicio": "00:00:09", "fin": "00:00:12", "transcripcion": "Okay first we need wood and lots of it" },
      { "inicio": "00:00:12", "fin": "00:00:15", "transcripcion": "Wait did you hear that noise behind me" },
      { "inicio": "00:00:15", "fin": "00:00:18", "transcripcion": "That was definitely not the cat" }
    ]
  }
]
```

| Campo | Significado |
| --- | --- |
| `name` | O nome do clip. |
| `inicio` / `fin` | Hora de inicio e de fin, como no teu CSV (mantense os nomes en español para que os ficheiros sigan sendo compatibles con versións anteriores de Clipperino). |
| `duration` | Duración como `HH:MM:SS`. |
| `totalSeconds` | Duración en segundos. |
| `transcriptions` | As liñas seleccionadas: `inicio`, `fin` e `transcripcion` (o texto). |

Os datos internos (números de liña, hora de creación e detalles de IA como o modelo e o motivo) **non** se inclúen. Consulta a [referencia de formatos de datos](/gl/clipperino/technical/data-formats/) para o esquema exacto.

## EDL (DaVinci Resolve)

Preme **EDL** para descargar `Timeline 1.edl`, unha Edit Decision List de **marcadores de cores**, dous por clip: un ao inicio e outro ao final.

```text
TITLE: Timeline 1
FCM: NON-DROP FRAME

001  001      V     C        01:00:09:00 01:00:09:01 01:00:09:00 01:00:09:01
Okay first we need wood and lots of it |C:ResolveColorBlue |M:Ghost in the house - Start |D:1

002  001      V     C        01:00:18:00 01:00:18:01 01:00:18:00 01:00:18:01
Okay first we need wood and lots of it |C:ResolveColorBlue |M:Ghost in the house - End |D:1
```

Como lelo:

- Cada marcador é un **evento dun fotograma**. É unha lista de marcadores, non unha lista de cortes: non contén o vídeo nin divide o teu material.
- O marcador chámase `<nome do clip> - Start` ou `<nome do clip> - End` e a súa nota é a primeira liña de texto do clip.
- As horas desprázanse **unha hora** (`00:00:09` pasa a `01:00:09:00`) porque as liñas de tempo de Resolve comezan en `01:00:00:00`. Os fotogramas son sempre `:00`.
- As cores rotan entre 16 cores de marcador de Resolve (Blue, Cyan, Green, Yellow, Red, Pink, ...), unha por clip, de modo que os dous marcadores dun clip coinciden.

### Usalo en DaVinci Resolve

1. Coloca o teu vídeo nunha liña de tempo que comece en `01:00:00:00` (o valor por defecto).
2. Escolle **File > Import > Timeline Markers from EDL...** e selecciona o ficheiro.
3. Os inicios e finais dos clips aparecen como marcadores de cores na liña de tempo.

:::note[Premiere e outros editores]
O texto emerxente da app menciona Premiere. O ficheiro é un EDL estándar con cores de marcador ao estilo de Resolve nos comentarios. Outros editores poden ler os eventos, pero as cores e os nomes de marcador son convencións de Resolve, e a importación noutros programas non se verificou.
:::

## Ficheiros de proxecto

Un **ficheiro de proxecto** garda todo o necesario para continuar máis tarde ou noutro equipo.

**Save Project** abre un diálogo cun nome suxerido, `clipperino-<nome do vídeo>-<data>`, e a extensión `.clpproj`. Os caracteres non válidos en nomes de ficheiro substitúense por `_`. O teu navegador descarga o ficheiro.

![O diálogo Save Project](/clipperino/save-project.png)

**Open Project** (ou soltar un ficheiro `.clpproj` na páxina) restaura a sesión. Se xa tes traballo aberto, pídese confirmación porque **substitúe a túa transcrición, clips e selección actuais**. Despois ábrese a lapela Editor e aparece un aviso *Project loaded*.

| Gárdase no ficheiro | Non se garda |
| --- | --- |
| Transcrición, clips, selección actual, última liña vista | O **ficheiro de vídeo** (só o seu nome e duración) |
| Nome e duración do vídeo | As suxestións de IA |
| | O volume, a clave de IA e outros axustes |

Tras abrir un proxecto, carga de novo o vídeo na lapela Preview. Clipperino compróbao co nome e a duración lembrados. Consulta [Vista previa](/gl/clipperino/guide/preview/#cargar-o-vídeo).

O ficheiro é un documento JSON comprimido con gzip (JSON plano en navegadores sen soporte de compresión), e os ficheiros da versión 1 de Clipperino seguen abríndose. Detalles na [referencia de formatos de datos](/gl/clipperino/technical/data-formats/#ficheiros-de-proxecto-clpproj).

:::tip[O gardado automático non é unha copia de seguranza]
O gardado automático da sesión vive nun navegador dun equipo e desaparece se borras os datos do sitio. Garda un ficheiro `.clpproj` para todo o que che importe.
:::
