---
title: Logging
description: Rexistro estruturado con criterio propio para Node.js, baseado en pino. Un evento ancho por petición.
---

## Que é Logging?

`@alexdevuwu/logging` é unha libraría de rexistro estruturado con criterio propio para Node.js. É unha capa fina en JavaScript ESM puro sobre [pino](https://getpino.io/), con `pino-pretty` para a saída en desenvolvemento e `pino-seq` para a agregación opcional en [Seq](https://datalust.co/seq).

## O problema que resolve

Unha petición típica pasa por 10–20 sentenzas de log repartidas entre middleware, controladores e clientes. Ningunha ten a imaxe completa e reconstruíla durante unha incidencia é lento.

Esta libraría segue o enfoque de **eventos anchos** (inspirado en [loggingsucks.com](https://loggingsucks.com/) e nas canonical log lines de Stripe): constrúe **un único evento con todo o contexto por petición e servizo** mentres se fai o traballo, e emítese **unha soa vez** ao final. Rexistra o que lle ocorreu á petición, non o que fai o teu código.

## Arquitectura

| Peza | Función |
| --- | --- |
| `createLogger` | Constrúe unha instancia de pino configurada (síncrono). Devolve `{ logger, flush, close }`. |
| Ciclo de vida do evento ancho | `startEvent` / `enrichEvent` / `endEvent` gardan campos nun `AsyncLocalStorage` e emiten exactamente unha liña. |
| `withContext` / `withOperation` | Abren un contexto para traballo non HTTP, ou rexistran unha subacción aniñada como evento fillo correlacionado. |
| Redacción | Un percorrido compilado enmascara segredos a calquera profundidade antes de serializar. |
| Saídas | Consola con formato, JSON nunha liña por stdout e un fluxo opcional por lotes a Seq. |
| `expressMiddleware` | Importación opcional que envolve cada petición de Express nun evento ancho. |

As funcións do evento ancho non chaman ao logger ata `endEvent`, e fano exactamente unha vez.

## Características clave

- **Eventos anchos**: unha liña canónica por petición, enriquecida desde calquera punto da pila sen pasar parámetros.
- **Operacións aniñadas**: unha subacción co seu propio resultado obtén un evento fillo correlacionado con `withOperation`.
- **Correlación de peticións**: `@request_id` / `@operation_id` automáticos e propagación de `x-request-id` en Express.
- **Identidade sen configuración**: `@service`, `@version` e `@instance_id` detéctanse sós (opción → variable de contorna → `package.json` / `os.hostname()` → `unknown`). Nada falla por falta de contexto.
- **Etiqueta de mensaxe**: cada mensaxe leva un prefixo de tres letras do servizo, por exemplo `[BIL] · Order created`. É constante por servizo, así que non afecta á agrupación de modelos de Seq.
- **Metadatos co prefixo `@`**: todos os campos que inxecta a libraría levan `@` (`@service`, `@outcome`, `@duration_ms`) para distinguilos dos teus.
- **Seguro por defecto**: contrasinais, tokens, cookies, claves de API e datos de tarxeta enmascáranse (75 % agochado, último 25 % visible).
- **Soporte de Seq**: define `SEQ_SERVER_URL` e os eventos chegan a Seq sen cambiar código.
- **Independente do framework**: funciona en webs, CLIs, workers, tarefas programadas e consumidores de colas.
- **Peche ordenado**: `close()` baleira os lotes de Seq pendentes antes de saír.

## Seguintes pasos

| Quero... | Le |
| --- | --- |
| Instalala e obter a miña primeira liña de log | [Instalación](/gl/logging/installation/) |
| Consultar unha opción, variable de contorna ou formato de saída | [Configuración](/gl/logging/configuration/) |
| Usar eventos anchos, operacións aniñadas, Express, erros e redacción | [Uso](/gl/logging/usage/) |

## Autor

- [@AlexDeveloperUwU](https://www.github.com/AlexDeveloperUwU)
