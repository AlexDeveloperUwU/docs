---
title: Logging
description: Opinionated structured logging for Node.js, built on pino. One wide event per request.
---

## What is Logging?

`@alexdevuwu/logging` is an opinionated structured-logging library for Node.js. It is a thin, pure-ESM JavaScript wrapper over [pino](https://getpino.io/), with `pino-pretty` for development output and `pino-seq` for optional [Seq](https://datalust.co/seq) aggregation.

## The problem it solves

A typical request touches 10–20 log statements scattered across middleware, handlers and clients. None of them has the full picture, and rebuilding it during an incident is slow.

This library follows the **wide events** approach (inspired by [loggingsucks.com](https://loggingsucks.com/) and Stripe's canonical log lines): build **one context-rich event per request per service** while the work happens, and emit it **once** at the end. Log what happened to the request, not what your code is doing.

## Architecture

| Piece | Role |
| --- | --- |
| `createLogger` | Builds a configured pino instance (sync). Returns `{ logger, flush, close }`. |
| Wide-event lifecycle | `startEvent` / `enrichEvent` / `endEvent` stage fields on an `AsyncLocalStorage` store and emit exactly one line. |
| `withContext` / `withOperation` | Open a context for non-HTTP work, or track a nested sub-action as its own correlated child event. |
| Redaction | A compiled walker masks secrets at any depth before serialization. |
| Streams | Pretty console, single-line JSON on stdout, and an optional batched Seq stream. |
| `expressMiddleware` | Optional subpath import that wraps each Express request in one wide event. |

The wide-event functions never call the logger until `endEvent`, and they do so exactly once.

## Key features

- **Wide events**: one canonical log line per request, enriched from anywhere in the call stack with no parameter threading.
- **Nested operations**: a sub-action with its own outcome gets its own correlated child event via `withOperation`.
- **Request correlation**: automatic `@request_id` / `@operation_id`, with `x-request-id` propagation in Express.
- **Zero-config identity**: `@service`, `@version` and `@instance_id` are auto-detected (option → env var → `package.json` / `os.hostname()` → `unknown`). Nothing throws for missing context.
- **Message tag**: every message is prefixed with a three-letter tag of the service name, for example `[BIL] · Order created`. It is constant per service, so Seq template grouping is unaffected.
- **`@`-prefixed metadata**: every library-injected field uses the `@` prefix (`@service`, `@outcome`, `@duration_ms`) so it stays distinct from your own fields.
- **Secure by default**: passwords, tokens, cookies, API keys and card data are masked (75% hidden, last 25% visible).
- **Seq support**: set `SEQ_SERVER_URL` and events flow to Seq with no code changes.
- **Framework-agnostic**: works in web apps, CLIs, workers, cron jobs and queue consumers.
- **Graceful shutdown**: `close()` flushes buffered Seq batches before exit.

## Where to go next

| I want to... | Read |
| --- | --- |
| Install it and get my first log line | [Installation](/logging/installation/) |
| Look up an option, env var or output format | [Configuration](/logging/configuration/) |
| Use wide events, nested operations, Express, errors and redaction | [Usage](/logging/usage/) |

## Author

- [@AlexDeveloperUwU](https://www.github.com/AlexDeveloperUwU)
