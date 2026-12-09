---
title: Instalación
description: Instala o paquete de logging, crea un logger e péchao correctamente.
---

## Requisitos

- Node.js **18 ou superior** (recoméndase 20 ou superior).
- O paquete é ESM puro: usa `import`, non `require`.
- Un servidor Seq é **opcional**. Sen el, a libraría rexistra na consola.

## Instalar

```bash
npm install @alexdevuwu/logging
```

Para ver os logs con formato en desenvolvemento, instala tamén `pino-pretty` (dependencia peer opcional; en produción non fai falta):

```bash
npm install --save-dev pino-pretty
```

:::note
Se a saída con formato está activa (por defecto fóra de produción) pero falta `pino-pretty`, a libraría non falla. Mostra un aviso único por stderr e volve a JSON por stdout.
:::

## Inicio rápido

```js
import { createLogger } from "@alexdevuwu/logging";

const { logger, close } = createLogger({ service: "billing-api" });

logger.info({ order_id: "ord_123", total_cents: 249900 }, "Order created");

const stripe = logger.child({ component: "stripe" });
stripe.warn({ customer_id: "cus_456", attempt: 2 }, "Payment retried");

// Ao pechar:
await close();
```

`createLogger` é síncrono. `service` é a única opción que normalmente defines; o resto detéctase só.

Saída en produción (unha liña JSON por evento):

```json
{
  "level": "info",
  "time": "2026-08-03T19:00:00.000Z",
  "@service": "billing-api",
  "@version": "1.4.2",
  "@environment": "production",
  "@instance_id": "web-1",
  "order_id": "ord_123",
  "total_cents": 249900,
  "msg": "[BIL] · Order created"
}
```

Cada evento inclúe automaticamente `@service`, `@version`, `@environment` e `@instance_id`.

## Compartir un logger

Se non podes pasar o logger polos imports, inicialízao unha vez ao arrincar e léeo onde o necesites:

```js
import { initLogger, getLogger } from "@alexdevuwu/logging";

initLogger({ service: "billing-api" }); // unha vez, ao arrincar
getLogger().info("Ready"); // en calquera outro sitio
```

`getLogger()` lanza un erro se nunca se chamou a `initLogger()`, así que esquecer a inicialización falla de forma visible.

## Express

```js
import express from "express";
import { createLogger, enrichEvent } from "@alexdevuwu/logging";
import { expressMiddleware } from "@alexdevuwu/logging/express";

const { logger } = createLogger({ service: "billing-api" });
const app = express();
app.use(expressMiddleware(logger)); // monta antes das túas rutas

app.post("/checkout", async (req, res) => {
  const order = await createOrder(req.body);
  enrichEvent({ user: { id: req.user.id }, total_cents: order.totalCents });
  res.status(201).json(order);
});
```

O middleware emite un evento por petición. Os controladores só chaman a `enrichEvent`.

## Peche

O fluxo a Seq envía os eventos por lotes. Chamar a `process.exit()` sen baleirar **descarta os eventos pendentes**, así que chama antes a `close()`:

```js
async function shutdown(signal) {
  logger.info({ signal }, "Shutdown requested");
  try {
    await Promise.race([
      close(), // baleira pino e o búfer de Seq; idempotente, nunca lanza
      new Promise((resolve) => setTimeout(resolve, 5000)), // limita a espera
    ]);
  } finally {
    process.exit(0);
  }
}

process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));
```

`SIGKILL` non se pode capturar; a xanela de lotes de Seq limita o que se pode perder nese caso.
