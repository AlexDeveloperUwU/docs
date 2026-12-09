---
title: Installation
description: Install the logging package, create a logger and shut it down cleanly.
---

## Requirements

- Node.js **18 or newer** (20 or newer recommended).
- The package is pure ESM: use `import`, not `require`.
- A Seq server is **optional**. Without it the library logs to the console.

## Install

```bash
npm install @alexdevuwu/logging
```

For pretty-printed logs in development, also install `pino-pretty` (an optional peer dependency; production installs don't need it):

```bash
npm install --save-dev pino-pretty
```

:::note
If pretty output is enabled (the default outside production) but `pino-pretty` is missing, the library does not fail. It prints a one-time warning on stderr and falls back to JSON on stdout.
:::

## Quick start

```js
import { createLogger } from "@alexdevuwu/logging";

const { logger, close } = createLogger({ service: "billing-api" });

logger.info({ order_id: "ord_123", total_cents: 249900 }, "Order created");

const stripe = logger.child({ component: "stripe" });
stripe.warn({ customer_id: "cus_456", attempt: 2 }, "Payment retried");

// On shutdown:
await close();
```

`createLogger` is synchronous. `service` is the only option you normally set; everything else is auto-detected.

Production output (one JSON line per event):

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

Every event carries `@service`, `@version`, `@environment` and `@instance_id` automatically.

## Share one logger

If you can't pass the logger through imports, initialize it once at startup and read it anywhere else:

```js
import { initLogger, getLogger } from "@alexdevuwu/logging";

initLogger({ service: "billing-api" }); // once, at startup
getLogger().info("Ready"); // anywhere else
```

`getLogger()` throws if `initLogger()` was never called, so a missing startup call fails loudly.

## Express

```js
import express from "express";
import { createLogger, enrichEvent } from "@alexdevuwu/logging";
import { expressMiddleware } from "@alexdevuwu/logging/express";

const { logger } = createLogger({ service: "billing-api" });
const app = express();
app.use(expressMiddleware(logger)); // mount before your routes

app.post("/checkout", async (req, res) => {
  const order = await createOrder(req.body);
  enrichEvent({ user: { id: req.user.id }, total_cents: order.totalCents });
  res.status(201).json(order);
});
```

The middleware emits one event per request. Handlers only call `enrichEvent`.

## Shutdown

The Seq stream batches events. Calling `process.exit()` without flushing **discards buffered events**, so call `close()` first:

```js
async function shutdown(signal) {
  logger.info({ signal }, "Shutdown requested");
  try {
    await Promise.race([
      close(), // flushes pino and the Seq buffer; idempotent, never throws
      new Promise((resolve) => setTimeout(resolve, 5000)), // bound the wait
    ]);
  } finally {
    process.exit(0);
  }
}

process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));
```

`SIGKILL` cannot be trapped; the Seq batching window bounds what can be lost in that case.
