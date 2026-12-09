---
title: Uso
description: Eventos anchos, operaciones anidadas, Express, resultados, errores y redacción.
---

## Qué API usar

Una pregunta lo decide: **¿esto pertenece a una petición o tarea que sigue en curso?**

- **Sí**: llama a `enrichEvent`. Nunca llames al logger directamente dentro de un controlador.
- **No** (arranque, cierre, un script de migración): llama a `logger` o `logger.child()` directamente.

```js
logger.info({ port: 3000 }, "Server listening"); // ciclo de vida, sin petición
enrichEvent({ order_id: order.id }); // dentro de una petición
```

## Eventos anchos

```js
import { startEvent, enrichEvent, endEvent } from "@alexdevuwu/logging";

startEvent({ "@route": "/checkout" }); // 1. abre el evento
enrichEvent({ order_id: order.id, total_cents: order.totalCents }); // 2. añade datos
endEvent("success"); // 3. emite exactamente una vez
```

| Función | Qué hace |
| --- | --- |
| `startEvent(fields?)` | Abre el evento, marca la hora de inicio y un `@request_id`. Llámala una vez por unidad de trabajo. |
| `enrichEvent(fields)` | Fusiona en profundidad los campos en el evento activo. Llámala desde cualquier punto de la misma cadena asíncrona. |
| `endEvent(outcome, extra?)` | Añade `@duration_ms` y `@outcome`, y emite una vez. Llámala desde un `finally` o una vía de finalización equivalente. |
| `getContext()` | Acceso de solo lectura al evento actual. |

La forma completa para cualquier unidad de trabajo:

```js
async function unitOfWork() {
  startEvent({ /* lo que ya se sabe */ });
  let outcome = "success";
  try {
    /* ...trabajo, llamando a enrichEvent según se descubre información... */
  } catch (err) {
    outcome = "error";
    endEvent(outcome, { err });
    throw err;
  } finally {
    if (outcome === "success") endEvent(outcome);
  }
}
```

## Fuera de un framework web

`startEvent` necesita un contexto activo. En Express lo crea el middleware. En una CLI, una tarea programada o un consumidor de colas, créalo con `withContext`, una vez por unidad de trabajo independiente:

```js
import { withContext, startEvent, enrichEvent, endEvent } from "@alexdevuwu/logging";

await withContext({ job: "nightly-settlement" }, async () => {
  startEvent({ "@job": "nightly-settlement" });
  try {
    const result = await settle();
    enrichEvent({ settled_count: result.count });
    endEvent("success");
  } catch (err) {
    endEvent("error", { err });
    throw err;
  }
});
```

No envuelvas un worker de larga duración entero en un único `withContext`, o cada mensaje que procese acabará en un solo evento.

## Operaciones anidadas

Envuelve en `withOperation` una subacción con resultado propio relevante (una notificación, una llamada de pago) en lugar de volver a llamar a `startEvent`:

```js
import { withOperation } from "@alexdevuwu/logging";

await withOperation("send-warning", { user_id: userId }, async () => {
  await notificationService.send(userId, "content-warning");
  // un throw se captura como error propio de esta operación, sin hacer fallar al padre
});
```

- El evento hijo tiene su propio `@operation_id`, un `@parent_operation_id` y el `@request_id` del padre.
- Se emite como línea propia (`Operation completed` / `Operation failed`) en cuanto termina la función.
- El padre recibe un array `@child_operations` (`operation_id`, `name`, `duration_ms`, `outcome`), limitado a 50 entradas; `@child_operations_truncated` cuenta el resto.
- Es seguro con concurrencia (`Promise.all`) y se puede anidar a cualquier profundidad.

Úsalo con moderación. Para todo lo demás basta `enrichEvent`.

## Express

`expressMiddleware(logger)` abre el contexto de la petición, respeta una cabecera `x-request-id` entrante (y la devuelve en la respuesta) y emite un evento cuando termina la respuesta. El resultado sale del código de estado.

Los controladores solo deberían llamar a `enrichEvent`. Llamar a `endEvent()` en un controlador funciona, pero sustituye el resultado basado en el código de estado por el que pases y el middleware omite su propia emisión.

## Resultados

`@outcome` es uno de:

| Resultado | Significado | Nivel de pino por defecto |
| --- | --- | --- |
| `success` | Terminó con normalidad. | `info` |
| `client_error` | Quien hizo la petición envió algo incorrecto. | `info` |
| `server_error` | Una petición válida falló por tu parte. | `error` |
| `error` | No aplica forma petición/respuesta (un bug, un fichero corrupto). | `error` |
| `unknown` | No se pudo determinar. | `info` |

Cualquier otro valor (un error tipográfico) se normaliza a `unknown` con un aviso único. En código no HTTP eliges tú el resultado:

```js
const outcome = err.statusCode >= 500 ? "server_error" : "client_error";
endEvent(outcome, { err });
```

`client_error` se queda en `info` para que las peticiones incorrectas rechazadas no inunden las alertas de error. Cámbialo por proyecto:

```js
createLogger({ service: "billing-api", outcomeLevels: { client_error: "warn" } });
```

## Errores

Pasa los errores como `err` (o `error`). Nunca los formatees a mano:

```js
endEvent("error", { err }); // → @error: { type, message, code, stack, cause? }
```

Las cadenas de `cause` se serializan con profundidad limitada. `serializeError(err)` se exporta para usarlo fuera del flujo de eventos anchos.

## Convenciones de campos

- Los nombres de los campos del log van en **snake_case** (`request_id`, `duration_ms`), aunque el código use camelCase.
- Usa sufijos de unidad (`_ms`, `_cents`) y unidades menores para el dinero (`249900`, no `2499.00`).
- Agrupa los campos por dominio: `user: { id, subscription }`, `payment: { ... }`.
- Los campos de alta cardinalidad (`user_id`, IDs de pedido) deben ir en los eventos.
- Los campos de la librería usan el prefijo `@`. Los tuyos nunca.

## Redacción

La redacción es automática. Cada objeto pasado a una llamada de log, incluidos los campos de `enrichEvent`, se recorre antes de serializar. Los valores de menos de 3 caracteres pasan a `***`; en los demás se enmascara el 75 % y queda visible el **último 25 %** (`supersecret` → `********ret`).

Nombres por defecto, detectados a cualquier profundidad: `password`, `passwd`, `secret`, `authorization`, `x-api-key`, `cookie`, `token`, `access_token`, `refresh_token`, `id_token`, `api_key`, `apiKey`, `private_key`, `credit_card`, `card_number`, `cvv`, `ssn`. `set-cookie` solo coincide como `headers["set-cookie"]`.

```js
createLogger({
  service: "billing-api",
  redact: ["session_id"], // añade nombres propios del proyecto
  redactRemove: ["token"], // quita uno por defecto a propósito
  redactCensor: (value, path) => "[hidden]", // control total, o un texto fijo
});
```

Sintaxis de rutas: `name` coincide a cualquier profundidad; `headers.authorization` es una cadena exacta; `req.*.authorization` usa `*` para cualquier clave. Los objetos de entrada nunca se modifican.

## Errores comunes

- **`console.log`**: sin estructura y sin posibilidad de consulta; no puede formar parte de un evento ancho.
- **Un logger por fichero**: configura una vez y usa `logger.child({ component })` para el contexto de cada módulo.
- **Mensajes con interpolación**: ``logger.info(`order ${id} failed`)`` rompe la agrupación de plantillas de Seq. Usa `logger.info({ order_id: id }, "Order failed")`.
- **Líneas dispersas por petición**: enriquece un único evento.
- **`startEvent()` anidado**: usa `withOperation` o `enrichEvent`.
- **Secretos nuevos sin redactar**: añade a `redact` los nombres de campos secretos nuevos.

## Probar código que la usa

Inyecta un `Writable` en memoria con `destination` en lugar de simular pino:

```js
import { Writable } from "node:stream";
import { createLogger } from "@alexdevuwu/logging";

const lines = [];
const destination = new Writable({
  write(chunk, _enc, cb) {
    lines.push(JSON.parse(chunk.toString()));
    cb();
  },
});
const { logger } = createLogger({ service: "test", destination });
```

## Siguientes pasos

La referencia completa, el razonamiento del diseño y una guía de migración están en el repositorio del paquete: `docs/USAGE.md` y `docs/SPEC.md`.
