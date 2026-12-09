---
title: Uso
description: Eventos anchos, operacións aniñadas, Express, resultados, erros e redacción.
---

## Que API usar

Unha pregunta decídeo: **isto pertence a unha petición ou tarefa que segue en curso?**

- **Si**: chama a `enrichEvent`. Nunca chames ao logger directamente dentro dun controlador.
- **Non** (arrinque, peche, un script de migración): chama a `logger` ou `logger.child()` directamente.

```js
logger.info({ port: 3000 }, "Server listening"); // ciclo de vida, sen petición
enrichEvent({ order_id: order.id }); // dentro dunha petición
```

## Eventos anchos

```js
import { startEvent, enrichEvent, endEvent } from "@alexdevuwu/logging";

startEvent({ "@route": "/checkout" }); // 1. abre o evento
enrichEvent({ order_id: order.id, total_cents: order.totalCents }); // 2. engade datos
endEvent("success"); // 3. emite exactamente unha vez
```

| Función | Que fai |
| --- | --- |
| `startEvent(fields?)` | Abre o evento, marca a hora de inicio e un `@request_id`. Chámaa unha vez por unidade de traballo. |
| `enrichEvent(fields)` | Fusiona en profundidade os campos no evento activo. Chámaa desde calquera punto da mesma cadea asíncrona. |
| `endEvent(outcome, extra?)` | Engade `@duration_ms` e `@outcome`, e emite unha vez. Chámaa desde un `finally` ou unha vía de finalización equivalente. |
| `getContext()` | Acceso de só lectura ao evento actual. |

A forma completa para calquera unidade de traballo:

```js
async function unitOfWork() {
  startEvent({ /* o que xa se sabe */ });
  let outcome = "success";
  try {
    /* ...traballo, chamando a enrichEvent segundo se descobre información... */
  } catch (err) {
    outcome = "error";
    endEvent(outcome, { err });
    throw err;
  } finally {
    if (outcome === "success") endEvent(outcome);
  }
}
```

## Fóra dun framework web

`startEvent` precisa dun contexto activo. En Express créao o middleware. Nunha CLI, unha tarefa programada ou un consumidor de colas, créao con `withContext`, unha vez por unidade de traballo independente:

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

Non envolvas un worker de longa duración enteiro nun único `withContext`, ou cada mensaxe que procese acabará nun só evento.

## Operacións aniñadas

Envolve en `withOperation` unha subacción con resultado propio relevante (unha notificación, unha chamada de pagamento) en vez de volver chamar a `startEvent`:

```js
import { withOperation } from "@alexdevuwu/logging";

await withOperation("send-warning", { user_id: userId }, async () => {
  await notificationService.send(userId, "content-warning");
  // un throw captúrase como erro propio desta operación, sen facer fallar ao pai
});
```

- O evento fillo ten o seu propio `@operation_id`, un `@parent_operation_id` e o `@request_id` do pai.
- Emítese como liña propia (`Operation completed` / `Operation failed`) en canto remata a función.
- O pai recibe un array `@child_operations` (`operation_id`, `name`, `duration_ms`, `outcome`), limitado a 50 entradas; `@child_operations_truncated` conta o resto.
- É seguro con concorrencia (`Promise.all`) e pódese aniñar a calquera profundidade.

Úsao con moderación. Para todo o demais abonda `enrichEvent`.

## Express

`expressMiddleware(logger)` abre o contexto da petición, respecta unha cabeceira `x-request-id` entrante (e devólvea na resposta) e emite un evento cando remata a resposta. O resultado sae do código de estado.

Os controladores só deberían chamar a `enrichEvent`. Chamar a `endEvent()` nun controlador funciona, pero substitúe o resultado baseado no código de estado polo que pases e o middleware omite a súa propia emisión.

## Resultados

`@outcome` é un de:

| Resultado | Significado | Nivel de pino por defecto |
| --- | --- | --- |
| `success` | Rematou con normalidade. | `info` |
| `client_error` | Quen fixo a petición enviou algo incorrecto. | `info` |
| `server_error` | Unha petición válida fallou pola túa parte. | `error` |
| `error` | Non aplica forma petición/resposta (un bug, un ficheiro corrupto). | `error` |
| `unknown` | Non se puido determinar. | `info` |

Calquera outro valor (un erro tipográfico) normalízase a `unknown` cun aviso único. En código non HTTP escolles ti o resultado:

```js
const outcome = err.statusCode >= 500 ? "server_error" : "client_error";
endEvent(outcome, { err });
```

`client_error` queda en `info` para que as peticións incorrectas rexeitadas non inunden as alertas de erro. Cámbiao por proxecto:

```js
createLogger({ service: "billing-api", outcomeLevels: { client_error: "warn" } });
```

## Erros

Pasa os erros como `err` (ou `error`). Nunca os formatees a man:

```js
endEvent("error", { err }); // → @error: { type, message, code, stack, cause? }
```

As cadeas de `cause` serialízanse con profundidade limitada. `serializeError(err)` expórtase para usalo fóra do fluxo de eventos anchos.

## Convencións de campos

- Os nomes dos campos do log van en **snake_case** (`request_id`, `duration_ms`), aínda que o código use camelCase.
- Usa sufixos de unidade (`_ms`, `_cents`) e unidades menores para os cartos (`249900`, non `2499.00`).
- Agrupa os campos por dominio: `user: { id, subscription }`, `payment: { ... }`.
- Os campos de alta cardinalidade (`user_id`, IDs de pedido) deben ir nos eventos.
- Os campos da libraría usan o prefixo `@`. Os teus nunca.

## Redacción

A redacción é automática. Cada obxecto pasado a unha chamada de log, incluídos os campos de `enrichEvent`, percórrese antes de serializar. Os valores de menos de 3 caracteres pasan a `***`; nos demais enmascárase o 75 % e queda visible o **último 25 %** (`supersecret` → `********ret`).

Nomes por defecto, detectados a calquera profundidade: `password`, `passwd`, `secret`, `authorization`, `x-api-key`, `cookie`, `token`, `access_token`, `refresh_token`, `id_token`, `api_key`, `apiKey`, `private_key`, `credit_card`, `card_number`, `cvv`, `ssn`. `set-cookie` só coincide como `headers["set-cookie"]`.

```js
createLogger({
  service: "billing-api",
  redact: ["session_id"], // engade nomes propios do proxecto
  redactRemove: ["token"], // quita un por defecto a propósito
  redactCensor: (value, path) => "[hidden]", // control total, ou un texto fixo
});
```

Sintaxe de rutas: `name` coincide a calquera profundidade; `headers.authorization` é unha cadea exacta; `req.*.authorization` usa `*` para calquera chave. Os obxectos de entrada nunca se modifican.

## Erros comúns

- **`console.log`**: sen estrutura e sen posibilidade de consulta; non pode formar parte dun evento ancho.
- **Un logger por ficheiro**: configura unha vez e usa `logger.child({ component })` para o contexto de cada módulo.
- **Mensaxes con interpolación**: ``logger.info(`order ${id} failed`)`` rompe a agrupación de modelos de Seq. Usa `logger.info({ order_id: id }, "Order failed")`.
- **Liñas dispersas por petición**: enriquece un único evento.
- **`startEvent()` aniñado**: usa `withOperation` ou `enrichEvent`.
- **Segredos novos sen redactar**: engade a `redact` os nomes de campos secretos novos.

## Probar código que a usa

Inxecta un `Writable` en memoria con `destination` en vez de simular pino:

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

## Máis información

A referencia completa, o razoamento do deseño e unha guía de migración están no repositorio do paquete: `docs/USAGE.md` e `docs/SPEC.md`.
