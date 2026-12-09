---
title: Primeiros pasos
description: Abre Clipperino, proba o proxecto de demostración, fai o tour e instálao como app sen conexión.
---

## Primeiro uso

A primeira vez que abres Clipperino aparece un diálogo de benvida que ofrece o **tour interactivo**. Podes saltalo e explorar pola túa conta; non volve aparecer (a app lembra no almacenamento do navegador que xa o viches).

![O diálogo de benvida](/clipperino/welcome.png)

Despois, a lapela **Editor** mostra unha transcrición baleira con tres opcións:

| Botón | Que fai |
| --- | --- |
| **Create from video** | Abre o caderno de Colab que transcribe un vídeo e xera un CSV listo para importar. Consulta [Xerar unha transcrición](/gl/clipperino/guide/csv-format/#xerar-unha-transcrición). |
| **Import** | Abre un selector de ficheiros para unha transcrición `.csv`. |
| **Take the tour** | Carga o proxecto de demostración e inicia o tour interactivo. |

![O editor baleiro](/clipperino/editor-empty.png)

## As dúas lapelas

Clipperino ten dúas zonas de traballo, que se cambian desde a cabeceira. Ambas permanecen cargadas, así que a posición de desprazamento e o vídeo consérvanse ao cambiar de lapela.

| Lapela | Función | Guía |
| --- | --- | --- |
| **Editor** | Importar unha transcrición, seleccionar liñas, crear e xestionar clips, exportar. | [Editor](/gl/clipperino/guide/editor/) |
| **Preview** | Cargar un vídeo, ver os clips nunha liña de tempo, reproducir e comprobalos. | [Vista previa](/gl/clipperino/guide/preview/) |

Cada lapela ten un botón **?** xunto ao seu nome que abre un breve diálogo de axuda.

## Botóns da cabeceira

| Botón | Onde | Que fai |
| --- | --- | --- |
| **Save Project** | Sempre | Descarga toda a sesión como ficheiro `.clpproj`. Consulta [Exportar e proxectos](/gl/clipperino/guide/export/#ficheiros-de-proxecto). |
| **Open Project** | Sempre | Abre un ficheiro `.clpproj` e substitúe a sesión actual tras confirmar. |
| **Demo Project** | Sempre (oculto mentres a demo está aberta) | Carga a demo incluída. |
| **Import CSV** | Editor, se non hai transcrición | Importa unha transcrición. |
| **Clear Data** | Editor, se hai transcrición | Elimina a transcrición, a selección e todos os clips tras confirmar. |
| **Load Video** / **Re-import Video** | Preview, se non hai vídeo cargado | Abre un vídeo. *Re-import Video* aparece cando o proxecto lembra un vídeo que aínda non volveches abrir. |
| **Clear Video** | Preview | Descarga o vídeo tras confirmar. |

## Proba o proxecto de demostración

Preme **Demo Project** na cabeceira. Carga unha transcrición curta, dous clips de exemplo e un pequeno vídeo de demostración para que pruebes a seleccionar, previsualizar e exportar sen os teus propios ficheiros. Un banner ofrece **Take the tour** e **Exit demo**.

- A demo **nunca se garda automaticamente**, polo que non pode sobrescribir a túa sesión real.
- Abrila substitúe a túa transcrición, clips e vídeo actuais, así que Clipperino pide confirmación antes se tes traballo aberto.
- **Exit demo** elimina a transcrición, os clips e o vídeo da demo.

![O proxecto de demostración co seu banner](/clipperino/demo.png)

### O tour interactivo

O tour é unha capa que non bloquea e segue a interface real. Cada paso agarda a que fagas a acción que describe (seleccionar un rango, gardar un clip, exportar, arrastrar a liña de tempo...) e avanza só. Podes retroceder ou saltar un paso en calquera momento; cada paso reconstrúe o estado que necesita, así que Atrás e Saltar funcionan desde calquera punto.

Inícias desde o diálogo de benvida, desde o botón **Take the tour** do editor baleiro, desde a ligazón **Take the tour** do banner da demo ou desde a ligazón **Take the interactive tour** de calquera dos diálogos de axuda.

## A túa sesión gárdase soa

Clipperino garda automaticamente no teu navegador a transcrición, os clips, a selección, as suxestións de IA e os datos do vídeo (uns 300 ms despois de cada cambio e ao saír da páxina). A próxima vez que abras a app no mesmo navegador, un diálogo **Welcome back** pregunta que facer:

- **Load previous session** restaura todo.
- **Start fresh** descarta a sesión gardada.

![O diálogo Welcome back](/clipperino/startup.png)

:::note[O ficheiro de vídeo non se garda]
Os navegadores non poden gardar un vídeo no almacenamento local. Clipperino só garda o **nome e a duración** do vídeo. Tras restaurar unha sesión, carga de novo o vídeo na lapela Preview (consulta [Vista previa](/gl/clipperino/guide/preview/#cargar-o-vídeo)).
:::

Se se supera a cota de almacenamento do navegador, unha mensaxe avisa de que os últimos cambios non se están gardando. Exporta os teus clips ou garda un ficheiro de proxecto.

## Instálao e úsao sen conexión

Clipperino é unha Progressive Web App. En Chrome ou Edge, usa a opción **Instalar** do navegador (icona da barra de enderezos ou menú) para engadilo como aplicación independente. Tras a primeira carga funciona sen conexión; un aviso confirma **Ready to work offline**.

Cando hai unha versión nova, aparece un botón **Update available** no pé, xunto ao número de versión. Preméo para recargar coa nova versión. A actualización nunca se aplica soa, así que non perderás traballo a metade da sesión.

:::caution[Sen conexión e IA]
As [suxestións con IA](/gl/clipperino/guide/ai/) opcionais necesitan conexión a internet. Todo o demais funciona sen conexión.
:::
