---
title: Usage
description: Wide events, nested operations, Express, outcomes, errors and redaction.
---

## Which API to use

One question decides it: **does this belong to a request or job that is still in progress?**

- **Yes**: call `enrichEvent`. Never call the logger directly from inside a handler.
- **No** (startup, shutdown, a migration script): call `logger` or `logger.child()` directly.

```js
logger.info({ port: 3000 }, "Server listening"); // lifecycle, no request
enrichEvent({ order_id: order.id }); // inside a request
```

## Wide events

```js
import { startEvent, enrichEvent, endEvent } from "@alexdevuwu/logging";

startEvent({ "@route": "/checkout" }); // 1. open the event
enrichEvent({ order_id: order.id, total_cents: order.totalCents }); // 2. add facts
endEvent("success"); // 3. emit exactly once
```

| Function | What it does |
| --- | --- |
| `startEvent(fields?)` | Opens the event, stamps the start time and a `@request_id`. Call once per unit of work. |
| `enrichEvent(fields)` | Deep-merges fields into the active event. Call it from anywhere in the same async chain. |
| `endEvent(outcome, extra?)` | Adds `@duration_ms` and `@outcome`, then emits once. Call it from a `finally` or an equivalent completion path. |
| `getContext()` | Read-only access to the current event. |

The full shape for any unit of work:

```js
async function unitOfWork() {
  startEvent({ /* known up front */ });
  let outcome = "success";
  try {
    /* ...work, calling enrichEvent as you learn things... */
  } catch (err) {
    outcome = "error";
    endEvent(outcome, { err });
    throw err;
  } finally {
    if (outcome === "success") endEvent(outcome);
  }
}
```

## Outside a web framework

`startEvent` needs an active context. In Express the middleware creates it. In a CLI, cron job or queue consumer, create it with `withContext`, once per independent unit of work:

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

Don't wrap a whole long-lived worker in a single `withContext`, or every message it handles collapses into one event.

## Nested operations

Wrap a sub-action that has its own meaningful outcome (a notification, a payment call) in `withOperation` instead of calling `startEvent` again:

```js
import { withOperation } from "@alexdevuwu/logging";

await withOperation("send-warning", { user_id: userId }, async () => {
  await notificationService.send(userId, "content-warning");
  // a throw is captured as this operation's own error, without failing the parent
});
```

- The child event has its own `@operation_id`, a `@parent_operation_id` and the parent's `@request_id`.
- It is emitted as its own line (`Operation completed` / `Operation failed`) as soon as the callback settles.
- The parent gets a `@child_operations` array (`operation_id`, `name`, `duration_ms`, `outcome`), capped at 50 entries; `@child_operations_truncated` counts the rest.
- It is safe under concurrency (`Promise.all`) and can be nested to any depth.

Use it narrowly. For everything else, `enrichEvent` is enough.

## Express

`expressMiddleware(logger)` opens the request context, honors an inbound `x-request-id` header (and echoes it back), and emits one event when the response finishes. The outcome comes from the status code.

Handlers should only call `enrichEvent`. Calling `endEvent()` in a handler still works, but it replaces the status-code outcome with whatever you passed and the middleware skips its own emission.

## Outcomes

`@outcome` is one of:

| Outcome | Meaning | Default pino level |
| --- | --- | --- |
| `success` | Completed normally. | `info` |
| `client_error` | The request-maker sent something bad. | `info` |
| `server_error` | A valid request failed on your side. | `error` |
| `error` | No request/response shape applies (a bug, a corrupted file). | `error` |
| `unknown` | Could not be determined. | `info` |

Anything else (a typo) is normalized to `unknown` with a one-time warning. In non-HTTP code you choose the outcome:

```js
const outcome = err.statusCode >= 500 ? "server_error" : "client_error";
endEvent(outcome, { err });
```

`client_error` stays at `info` so rejected bad requests don't flood error alerting. Override per project:

```js
createLogger({ service: "billing-api", outcomeLevels: { client_error: "warn" } });
```

## Errors

Pass errors as `err` (or `error`). Never format them by hand:

```js
endEvent("error", { err }); // → @error: { type, message, code, stack, cause? }
```

`cause` chains are serialized with a bounded depth. `serializeError(err)` is exported for use outside the wide-event flow.

## Field conventions

- Log field names are **snake_case** (`request_id`, `duration_ms`), even though code is camelCase.
- Use unit suffixes (`_ms`, `_cents`) and minor units for money (`249900`, not `2499.00`).
- Group fields per domain: `user: { id, subscription }`, `payment: { ... }`.
- High-cardinality fields (`user_id`, order IDs) belong in events.
- Library fields use the `@` prefix. Your own fields never do.

## Redaction

Redaction is automatic. Every object passed to a log call, including `enrichEvent` fields, is walked before serialization. Values shorter than 3 characters become `***`; otherwise 75% is masked and the **last 25%** stays visible (`supersecret` → `********ret`).

Default names, matched at any depth: `password`, `passwd`, `secret`, `authorization`, `x-api-key`, `cookie`, `token`, `access_token`, `refresh_token`, `id_token`, `api_key`, `apiKey`, `private_key`, `credit_card`, `card_number`, `cvv`, `ssn`. `set-cookie` only matches as `headers["set-cookie"]`.

```js
createLogger({
  service: "billing-api",
  redact: ["session_id"], // add project-specific names
  redactRemove: ["token"], // remove a default on purpose
  redactCensor: (value, path) => "[hidden]", // full control, or a fixed string
});
```

Path syntax: `name` matches at any depth; `headers.authorization` is an exact chain; `req.*.authorization` uses `*` for any single key. Inputs are never mutated.

## Common mistakes

- **`console.log`**: unstructured and unqueryable; it can't join a wide event.
- **A logger per file**: configure once, use `logger.child({ component })` for module context.
- **String-interpolated messages**: ``logger.info(`order ${id} failed`)`` breaks Seq template grouping. Use `logger.info({ order_id: id }, "Order failed")`.
- **Scattered lines per request**: enrich one event instead.
- **Nested `startEvent()`**: use `withOperation` or `enrichEvent`.
- **Unredacted new secrets**: add new secret-bearing field names to `redact`.

## Testing code that uses it

Inject an in-memory `Writable` through `destination` instead of mocking pino:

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

## Next steps

Full reference, design rationale and a migration playbook live in the package repository: `docs/USAGE.md` and `docs/SPEC.md`.
