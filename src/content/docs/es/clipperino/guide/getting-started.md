---
title: Primeros pasos
description: Abre Clipperino, prueba el proyecto de demostración, haz el tour e instálalo como app sin conexión.
---

## Primer uso

La primera vez que abres Clipperino aparece un diálogo de bienvenida que ofrece el **tour interactivo**. Puedes saltártelo y explorar por tu cuenta; no vuelve a aparecer (la app recuerda en el almacenamiento del navegador que ya lo viste).

![El diálogo de bienvenida](/clipperino/welcome.png)

Después, la pestaña **Editor** muestra una transcripción vacía con tres opciones:

| Botón | Qué hace |
| --- | --- |
| **Create from video** | Abre el cuaderno de Colab que transcribe un vídeo y genera un CSV listo para importar. Consulta [Generar una transcripción](/es/clipperino/guide/csv-format/#generar-una-transcripción). |
| **Import** | Abre un selector de archivos para una transcripción `.csv`. |
| **Take the tour** | Carga el proyecto de demostración e inicia el tour interactivo. |

![El editor vacío](/clipperino/editor-empty.png)

## Las dos pestañas

Clipperino tiene dos zonas de trabajo, que se cambian desde la cabecera. Ambas permanecen cargadas, así que la posición de desplazamiento y el vídeo se conservan al cambiar de pestaña.

| Pestaña | Función | Guía |
| --- | --- | --- |
| **Editor** | Importar una transcripción, seleccionar líneas, crear y gestionar clips, exportar. | [Editor](/es/clipperino/guide/editor/) |
| **Preview** | Cargar un vídeo, ver los clips en una línea de tiempo, reproducir y comprobarlos. | [Vista previa](/es/clipperino/guide/preview/) |

Cada pestaña tiene un botón **?** junto a su nombre que abre un breve diálogo de ayuda.

## Botones de la cabecera

| Botón | Dónde | Qué hace |
| --- | --- | --- |
| **Save Project** | Siempre | Descarga toda la sesión como archivo `.clpproj`. Consulta [Exportar y proyectos](/es/clipperino/guide/export/#archivos-de-proyecto). |
| **Open Project** | Siempre | Abre un archivo `.clpproj` y sustituye la sesión actual tras confirmar. |
| **Demo Project** | Siempre (oculto mientras la demo está abierta) | Carga la demo incluida. |
| **Import CSV** | Editor, si no hay transcripción | Importa una transcripción. |
| **Clear Data** | Editor, si hay transcripción | Elimina la transcripción, la selección y todos los clips tras confirmar. |
| **Load Video** / **Re-import Video** | Preview, si no hay vídeo cargado | Abre un vídeo. *Re-import Video* aparece cuando el proyecto recuerda un vídeo que aún no has vuelto a abrir. |
| **Clear Video** | Preview | Descarga el vídeo tras confirmar. |

## Prueba el proyecto de demostración

Pulsa **Demo Project** en la cabecera. Carga una transcripción corta, dos clips de ejemplo y un pequeño vídeo de demostración para que pruebes a seleccionar, previsualizar y exportar sin tus propios archivos. Un banner ofrece **Take the tour** y **Exit demo**.

- La demo **nunca se guarda automáticamente**, por lo que no puede sobrescribir tu sesión real.
- Abrirla sustituye tu transcripción, clips y vídeo actuales, así que Clipperino pide confirmación antes si tienes trabajo abierto.
- **Exit demo** elimina la transcripción, los clips y el vídeo de la demo.

![El proyecto de demostración con su banner](/clipperino/demo.png)

### El tour interactivo

El tour es una capa que no bloquea y sigue la interfaz real. Cada paso espera a que hagas la acción que describe (seleccionar un rango, guardar un clip, exportar, arrastrar la línea de tiempo...) y avanza solo. Puedes retroceder o saltar un paso en cualquier momento; cada paso reconstruye el estado que necesita, así que Atrás y Saltar funcionan desde cualquier punto.

Se inicia desde el diálogo de bienvenida, desde el botón **Take the tour** del editor vacío, desde el enlace **Take the tour** del banner de la demo o desde el enlace **Take the interactive tour** de cualquiera de los diálogos de ayuda.

## Tu sesión se guarda sola

Clipperino guarda automáticamente en tu navegador la transcripción, los clips, la selección, las sugerencias de IA y los datos del vídeo (unos 300 ms después de cada cambio y al salir de la página). La próxima vez que abras la app en el mismo navegador, un diálogo **Welcome back** pregunta qué hacer:

- **Load previous session** restaura todo.
- **Start fresh** descarta la sesión guardada.

![El diálogo Welcome back](/clipperino/startup.png)

:::note[El archivo de vídeo no se guarda]
Los navegadores no pueden guardar un vídeo en el almacenamiento local. Clipperino solo guarda el **nombre y la duración** del vídeo. Tras restaurar una sesión, carga de nuevo el vídeo en la pestaña Preview (consulta [Vista previa](/es/clipperino/guide/preview/#cargar-el-vídeo)).
:::

Si se supera la cuota de almacenamiento del navegador, un mensaje avisa de que los últimos cambios no se están guardando. Exporta tus clips o guarda un archivo de proyecto.

## Instálala y úsala sin conexión

Clipperino es una Progressive Web App. En Chrome o Edge, usa la opción **Instalar** del navegador (icono de la barra de direcciones o menú) para añadirla como aplicación independiente. Tras la primera carga funciona sin conexión; un aviso confirma **Ready to work offline**.

Cuando hay una versión nueva, aparece un botón **Update available** en el pie, junto al número de versión. Púlsalo para recargar con la nueva versión. La actualización nunca se aplica sola, así que no perderás trabajo a mitad de sesión.

:::caution[Sin conexión e IA]
Las [sugerencias con IA](/es/clipperino/guide/ai/) opcionales necesitan conexión a internet. Todo lo demás funciona sin conexión.
:::
