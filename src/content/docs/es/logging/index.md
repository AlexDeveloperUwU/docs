---
title: Logging
description: Registro estructurado y con criterio propio para Node.js, basado en pino. Un evento ancho por petición.
---

## ¿Qué es Logging?

`@alexdevuwu/logging` es una librería de registro estructurado con criterio propio para Node.js. Es una capa fina en JavaScript ESM puro sobre [pino](https://getpino.io/), con `pino-pretty` para la salida en desarrollo y `pino-seq` para la agregación opcional en [Seq](https://datalust.co/seq).

## El problema que resuelve

Una petición típica pasa por 10–20 sentencias de log repartidas entre middleware, controladores y clientes. Ninguna tiene la imagen completa y reconstruirla durante una incidencia es lento.

Esta librería sigue el enfoque de **eventos anchos** (inspirado en [loggingsucks.com](https://loggingsucks.com/) y en las canonical log lines de Stripe): construye **un único evento con todo el contexto por petición y servicio** mientras se hace el trabajo, y lo emite **una sola vez** al final. Registra lo que le ocurrió a la petición, no lo que hace tu código.

## Arquitectura

| Pieza | Función |
| --- | --- |
| `createLogger` | Construye una instancia de pino configurada (síncrono). Devuelve `{ logger, flush, close }`. |
| Ciclo de vida del evento ancho | `startEvent` / `enrichEvent` / `endEvent` guardan campos en un `AsyncLocalStorage` y emiten exactamente una línea. |
| `withContext` / `withOperation` | Abren un contexto para trabajo no HTTP, o registran una subacción anidada como evento hijo correlacionado. |
| Redacción | Un recorrido compilado enmascara secretos a cualquier profundidad antes de serializar. |
| Salidas | Consola con formato, JSON en una línea por stdout y un flujo opcional por lotes a Seq. |
| `expressMiddleware` | Importación opcional que envuelve cada petición de Express en un evento ancho. |

Las funciones del evento ancho no llaman al logger hasta `endEvent`, y lo hacen exactamente una vez.

## Características clave

- **Eventos anchos**: una línea canónica por petición, enriquecida desde cualquier punto de la pila sin pasar parámetros.
- **Operaciones anidadas**: una subacción con su propio resultado obtiene un evento hijo correlacionado con `withOperation`.
- **Correlación de peticiones**: `@request_id` / `@operation_id` automáticos y propagación de `x-request-id` en Express.
- **Identidad sin configuración**: `@service`, `@version` y `@instance_id` se detectan solos (opción → variable de entorno → `package.json` / `os.hostname()` → `unknown`). Nada falla por falta de contexto.
- **Etiqueta de mensaje**: cada mensaje lleva un prefijo de tres letras del servicio, por ejemplo `[BIL] · Order created`. Es constante por servicio, así que no afecta a la agrupación de plantillas de Seq.
- **Metadatos con prefijo `@`**: todos los campos que inyecta la librería llevan `@` (`@service`, `@outcome`, `@duration_ms`) para distinguirlos de los tuyos.
- **Seguro por defecto**: contraseñas, tokens, cookies, claves de API y datos de tarjeta se enmascaran (75 % oculto, último 25 % visible).
- **Soporte de Seq**: define `SEQ_SERVER_URL` y los eventos llegan a Seq sin cambiar código.
- **Independiente del framework**: funciona en webs, CLIs, workers, tareas programadas y consumidores de colas.
- **Cierre ordenado**: `close()` vacía los lotes de Seq pendientes antes de salir.

## Siguientes pasos

| Quiero... | Lee |
| --- | --- |
| Instalarla y obtener mi primera línea de log | [Instalación](/es/logging/installation/) |
| Consultar una opción, variable de entorno o formato de salida | [Configuración](/es/logging/configuration/) |
| Usar eventos anchos, operaciones anidadas, Express, errores y redacción | [Uso](/es/logging/usage/) |

## Autor

- [@AlexDeveloperUwU](https://www.github.com/AlexDeveloperUwU)
