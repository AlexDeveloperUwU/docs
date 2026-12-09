---
title: Instalación
description: Instala el paquete de logging, crea un logger y ciérralo correctamente.
---

## Requisitos

- Node.js **18 o superior** (se recomienda 20 o superior).
- El paquete es ESM puro: usa `import`, no `require`.
- Un servidor Seq es **opcional**. Sin él, la librería registra en la consola.

## Instalar

```bash
npm install @alexdevuwu/logging
```

Para ver los logs con formato en desarrollo, instala también `pino-pretty` (dependencia peer opcional; en producción no hace falta):

```bash
npm install --save-dev pino-pretty
```

:::note
Si la salida con formato está activa (por defecto fuera de producción) pero falta `pino-pretty`, la librería no falla. Muestra un aviso único por stderr y vuelve a JSON por stdout.
:::

## Inicio rápido

```js
import { createLogger } from "@alexdevuwu/logging";

const { logger, close } = createLogger({ service: "billing-api" });

logger.info({ order_id: "ord_123", total_cents: 249900 }, "Order created");

const stripe = logger.child({ component: "stripe" });
stripe.warn({ customer_id: "cus_456", attempt: 2 }, "Payment retried");

// Al cerrar:
await close();
```

`createLogger` es síncrono. `service` es la única opción que normalmente defines; el resto se detecta solo.

Salida en producción (una línea JSON por evento):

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

Cada evento incluye automáticamente `@service`, `@version`, `@environment` y `@instance_id`.

## Compartir un logger

Si no puedes pasar el logger por imports, inicialízalo una vez al arrancar y léelo donde lo necesites:

```js
import { initLogger, getLogger } from "@alexdevuwu/logging";

initLogger({ service: "billing-api" }); // una vez, al arrancar
getLogger().info("Ready"); // en cualquier otro sitio
```

`getLogger()` lanza un error si nunca se llamó a `initLogger()`, así que olvidar la inicialización falla de forma visible.

## Express

```js
import express from "express";
import { createLogger, enrichEvent } from "@alexdevuwu/logging";
import { expressMiddleware } from "@alexdevuwu/logging/express";

const { logger } = createLogger({ service: "billing-api" });
const app = express();
app.use(expressMiddleware(logger)); // monta antes de tus rutas

app.post("/checkout", async (req, res) => {
  const order = await createOrder(req.body);
  enrichEvent({ user: { id: req.user.id }, total_cents: order.totalCents });
  res.status(201).json(order);
});
```

El middleware emite un evento por petición. Los controladores solo llaman a `enrichEvent`.

## Cierre

El flujo a Seq envía los eventos por lotes. Llamar a `process.exit()` sin vaciar **descarta los eventos pendientes**, así que llama antes a `close()`:

```js
async function shutdown(signal) {
  logger.info({ signal }, "Shutdown requested");
  try {
    await Promise.race([
      close(), // vacía pino y el búfer de Seq; idempotente, nunca lanza
      new Promise((resolve) => setTimeout(resolve, 5000)), // limita la espera
    ]);
  } finally {
    process.exit(0);
  }
}

process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));
```

`SIGKILL` no se puede capturar; la ventana de lotes de Seq limita lo que se puede perder en ese caso.
