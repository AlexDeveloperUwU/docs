---
title: Sugerencias con IA
description: Obtén una lista corta de candidatos a clip de Google Gemini con tu propia clave gratuita, y revisa y conserva los que te gusten.
---

Las sugerencias con IA son **opcionales**. Clipperino pide a un modelo Gemini de Google que lea tu transcripción y proponga candidatos a clip. Tú mantienes el control: las sugerencias son solo una lista corta hasta que las conviertas en clips.

![Sugerencias pendientes junto a los clips guardados](/clipperino/ai-suggestions.png)

## Qué necesitas

- Una transcripción importada en el Editor (los botones están ocultos en el proyecto de demostración).
- Una **clave de API de Gemini**. Hay una clave gratuita en [Google AI Studio](https://aistudio.google.com/apikey).
- Conexión a internet.

:::caution[Privacidad]
Esta es la única función que envía datos fuera de tu navegador. **Todo el texto de la transcripción** se envía a la API de Gemini de Google con tu clave. En el nivel gratuito, Google puede usar los prompts para mejorar sus modelos, así que no envíes transcripciones que quieras mantener privadas. El modelo nunca ve tu vídeo, solo el texto.

Clipperino muestra este aviso una vez, antes de la primera petición, con un botón **Send and don't ask again**.
:::

## Configurar la clave

1. En **Created Clips**, pulsa el icono de la llave junto a **Suggest clips with AI** (o pulsa directamente **Suggest clips with AI**, que abre el diálogo si no hay clave guardada).
2. Pega tu clave en **Gemini API key**.
3. Si quieres, cambia el **Model**. El predeterminado es `gemini-3.8-flash`.
4. Pulsa **Suggest clips**.

![El diálogo AI settings](/clipperino/ai-settings.png)

La clave se guarda **solo en tu navegador** (en el almacenamiento local, bajo `clipperino_ai`) y se envía a Google en una cabecera de la petición, nunca en una URL. **Remove key**, en el mismo diálogo, la borra. **Clear Data** no borra la clave.

## Pedir sugerencias

Pulsa **Suggest clips with AI**. Una tarjeta de progreso dice *"Asking the model... this can take a few minutes"* y ofrece **Cancel**. Cuando el modelo responde, un aviso indica cuántos clips se sugirieron y la sección **Suggested by AI** aparece sobre tus clips.

El prompt pide entre 20 y 30 momentos que funcionen como clips independientes para redes sociales (graciosos, sorprendentes o citables), cada uno un rango de 1 a 10 líneas consecutivas, sin solapamientos, omitiendo saludos, problemas técnicos y tiempos muertos.

### Qué filtra Clipperino

La respuesta del modelo se valida antes de que la veas. Una sugerencia se descarta si:

- está mal formada o apunta fuera de la transcripción,
- tiene más de **10 líneas**,
- tiene el nombre vacío, un nombre de más de 80 caracteres o un motivo de más de 200,
- se solapa con una línea ya usada por uno de tus clips o con una sugerencia anterior.

Si no queda nada utilizable aparece *"The model found no usable clips. Try again; results vary."*

## Trabajar con las sugerencias

Cada tarjeta de sugerencia muestra su nombre, una insignia **AI**, el motivo en una frase del modelo, sus horas, duración y número de líneas.

| Control | Qué hace |
| --- | --- |
| **Select** | Carga las líneas de la sugerencia en *Current Selection* y marca la tarjeta como **In selection**. Puedes ajustar las líneas y pulsar **Add Clip** (el nombre ya viene rellenado). |
| **Discard** | Elimina esta sugerencia. |
| Icono de reproducir | **Preview in the video**: desplaza la transcripción a su primera línea y lleva el vídeo a su inicio. |
| **Discard all** | Elimina todas las sugerencias. |

En la línea de tiempo de [Vista previa](/es/clipperino/guide/preview/), las sugerencias aparecen como **bloques violeta discontinuos**; haz clic en uno para saltar a él.

Al guardar una sugerencia como clip:

- Si dejaste sus líneas **sin cambios**, el clip conserva su marca de IA (una insignia **AI**, con el motivo como descripción emergente).
- Si **cambiaste** las líneas, pasa a ser un clip normal.
- En ambos casos la sugerencia sale de la lista corta.

Las sugerencias se guardan en tu navegador con el resto de la sesión, pero **no** forman parte de los archivos de proyecto `.clpproj` ni de las exportaciones.

## Cuando algo sale mal

| Mensaje | Significado | Qué hacer |
| --- | --- | --- |
| *Google is busy, retrying (attempt N of 6)* | La API respondió 429, 500 o 503. Clipperino reintenta hasta 6 veces con esperas crecientes (10 s, 20 s, ...). | Espera, o pulsa **Cancel**. |
| **Google is still busy** | Fallaron todos los reintentos. | **Try Flash Lite** (un modelo de reserva más ligero), **Try again** o **Dismiss**. |
| **Google refused the request** | Se rechazó la clave o la petición (HTTP 400, 401 o 403). | **Open AI settings** y comprueba la clave. |
| **Suggestions failed** | Cualquier otro error, o una respuesta que no era JSON válido. | **Try again** o **Dismiss**. |

:::tip[Trátalo como una lista corta]
El modelo juzga solo el texto de la transcripción. Comprueba siempre las sugerencias en **Preview** antes de quedártelas.
:::
