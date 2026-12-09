---
title: Suxestións con IA
description: Obtén unha lista curta de candidatos a clip de Google Gemini coa túa propia clave gratuíta, e revisa e conserva os que che gusten.
---

As suxestións con IA son **opcionais**. Clipperino pídelle a un modelo Gemini de Google que lea a túa transcrición e propoña candidatos a clip. Ti mantés o control: as suxestións son só unha lista curta ata que as convirtas en clips.

![Suxestións pendentes xunto aos clips gardados](/clipperino/ai-suggestions.png)

## Que necesitas

- Unha transcrición importada no Editor (os botóns están ocultos no proxecto de demostración).
- Unha **clave de API de Gemini**. Hai unha clave gratuíta en [Google AI Studio](https://aistudio.google.com/apikey).
- Conexión a internet.

:::caution[Privacidade]
Esta é a única función que envía datos fóra do teu navegador. **Todo o texto da transcrición** envíase á API de Gemini de Google coa túa clave. No nivel gratuíto, Google pode usar os prompts para mellorar os seus modelos, así que non envíes transcricións que queiras manter privadas. O modelo nunca ve o teu vídeo, só o texto.

Clipperino mostra este aviso unha vez, antes da primeira petición, cun botón **Send and don't ask again**.
:::

## Configurar a clave

1. En **Created Clips**, preme a icona da chave xunto a **Suggest clips with AI** (ou preme directamente **Suggest clips with AI**, que abre o diálogo se non hai clave gardada).
2. Pega a túa clave en **Gemini API key**.
3. Se queres, cambia o **Model**. O predeterminado é `gemini-3.8-flash`.
4. Preme **Suggest clips**.

![O diálogo AI settings](/clipperino/ai-settings.png)

A clave gárdase **só no teu navegador** (no almacenamento local, baixo `clipperino_ai`) e envíase a Google nunha cabeceira da petición, nunca nunha URL. **Remove key**, no mesmo diálogo, bórraa. **Clear Data** non borra a clave.

## Pedir suxestións

Preme **Suggest clips with AI**. Unha tarxeta de progreso di *"Asking the model... this can take a few minutes"* e ofrece **Cancel**. Cando o modelo responde, un aviso indica cantos clips se suxeriron e a sección **Suggested by AI** aparece sobre os teus clips.

O prompt pide entre 20 e 30 momentos que funcionen como clips independentes para redes sociais (graciosos, sorprendentes ou citables), cada un un rango de 1 a 10 liñas consecutivas, sen solapamentos, omitindo saúdos, problemas técnicos e tempos mortos.

### Que filtra Clipperino

A resposta do modelo valídase antes de que a vexas. Unha suxestión descártase se:

- está mal formada ou apunta fóra da transcrición,
- ten máis de **10 liñas**,
- ten o nome baleiro, un nome de máis de 80 caracteres ou un motivo de máis de 200,
- se solapa cunha liña xa usada por un dos teus clips ou cunha suxestión anterior.

Se non queda nada utilizable aparece *"The model found no usable clips. Try again; results vary."*

## Traballar coas suxestións

Cada tarxeta de suxestión mostra o seu nome, unha insignia **AI**, o motivo nunha frase do modelo, as súas horas, duración e número de liñas.

| Control | Que fai |
| --- | --- |
| **Select** | Carga as liñas da suxestión en *Current Selection* e marca a tarxeta como **In selection**. Podes axustar as liñas e premer **Add Clip** (o nome xa vén cuberto). |
| **Discard** | Elimina esta suxestión. |
| Icona de reproducir | **Preview in the video**: despraza a transcrición á súa primeira liña e leva o vídeo ao seu inicio. |
| **Discard all** | Elimina todas as suxestións. |

Na liña de tempo de [Vista previa](/gl/clipperino/guide/preview/), as suxestións aparecen como **bloques violeta descontinuos**; fai clic nun para saltar a el.

Ao gardar unha suxestión como clip:

- Se deixaches as súas liñas **sen cambios**, o clip conserva a súa marca de IA (unha insignia **AI**, co motivo como descrición emerxente).
- Se **cambiaches** as liñas, pasa a ser un clip normal.
- En ambos casos a suxestión sae da lista curta.

As suxestións gárdanse no teu navegador co resto da sesión, pero **non** forman parte dos ficheiros de proxecto `.clpproj` nin das exportacións.

## Cando algo sae mal

| Mensaxe | Significado | Que facer |
| --- | --- | --- |
| *Google is busy, retrying (attempt N of 6)* | A API respondeu 429, 500 ou 503. Clipperino reintenta ata 6 veces con esperas crecentes (10 s, 20 s, ...). | Agarda, ou preme **Cancel**. |
| **Google is still busy** | Fallaron todos os reintentos. | **Try Flash Lite** (un modelo de reserva máis lixeiro), **Try again** ou **Dismiss**. |
| **Google refused the request** | Rexeitouse a clave ou a petición (HTTP 400, 401 ou 403). | **Open AI settings** e comproba a clave. |
| **Suggestions failed** | Calquera outro erro, ou unha resposta que non era JSON válido. | **Try again** ou **Dismiss**. |

:::tip[Trátao como unha lista curta]
O modelo xulga só o texto da transcrición. Comproba sempre as suxestións en **Preview** antes de quedar con elas.
:::
