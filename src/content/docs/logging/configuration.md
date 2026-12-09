---
title: Configuration
description: Every option, environment variable and output format of the logging package.
---

Precedence is always: **explicit option → environment variable → auto-detected value → built-in default**.

## Options

All options are passed to `createLogger(options)`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `service` | string | `SERVICE_NAME` → `package.json` name → `unknown` | Service name (`@service`) and source of the message tag. |
| `level` | string | `LOG_LEVEL`, else `info` (production) / `debug` | Minimum level: `trace`, `debug`, `info`, `warn`, `error`, `fatal`. |
| `environment` | string | `NODE_ENV`, else `development` | Sets `@environment`. |
| `version` | string | `SERVICE_VERSION` → `package.json` version → `unknown` | Sets `@version`. |
| `instanceId` | string | `HOSTNAME` → `os.hostname()` → random UUID | Sets `@instance_id`. |
| `pretty` | boolean | `LOG_PRETTY`, else `true` unless production | Pretty console output (needs `pino-pretty`). |
| `seq` | object | enabled only if a server URL is set | Seq stream settings, see below. |
| `seqLevel` | string | `info` (dev) / `warn` (production) | Minimum level sent to Seq. |
| `outcomeLevels` | object | see [Outcomes](/logging/usage/#outcomes) | Per-outcome pino level overrides. |
| `redact` | string[] | none | Extra redaction paths, merged with the defaults. |
| `redactRemove` | string[] | none | Default redaction paths to remove on purpose. |
| `redactCensor` | string \| function | proportional mask | Replacement value, or `(value, path) => string`. |
| `base` | object | none | Extra fields added to every event. |
| `serializers` | object | none | Extra pino serializers, merged over the defaults. |
| `destination` | Writable | none | Custom destination (used for testing). Bypasses all streams. |
| `stdoutAsync` | boolean | `true` | Non-blocking stdout. |

`@node_version` (`process.version`) is always included in every event.

### Seq options

| Option | Env var | Description |
| --- | --- | --- |
| `seq.serverUrl` | `SEQ_SERVER_URL` | Seq endpoint, for example `http://localhost:5341`. Setting it enables Seq. |
| `seq.apiKey` | `SEQ_API_KEY` | Optional API key. |
| `seq.maxBatchingTime` | `SEQ_MAX_BATCHING_TIME_MS` | Maximum time a batch is held before sending (ms). |
| `seq.eventSizeLimit` | `SEQ_EVENT_SIZE_LIMIT` | Per-event byte cap. |
| `seq.batchSizeLimit` | `SEQ_BATCH_SIZE_LIMIT` | Per-batch byte cap. |
| `seq.onError` | none | Delivery-failure handler. **Never log inside it** (recursion risk). |
| `seq.additionalProperties` | none | Properties attached to every Seq event. |
| `seq.logOtherAs` | none | Seq level for unstructured output (`Verbose` … `Fatal`). |

Any other [`seq-logging`](https://github.com/datalust/seq-logging) option passes through untouched.

## Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `SERVICE_NAME` | from `package.json` | Service name. |
| `LOG_LEVEL` | `info` (production) / `debug` | Minimum log level. |
| `NODE_ENV` | `development` | Environment; drives the pretty and level defaults. |
| `SERVICE_VERSION` | from `package.json` | `@version`. |
| `HOSTNAME` | `os.hostname()` | `@instance_id`. |
| `LOG_PRETTY` | on unless production | `1`, `true`, `0` or `false`. |
| `LOG_REDACT_PATHS` | none | Comma-separated paths **added** to `redact`. |
| `SEQ_SERVER_URL` | none | Enables the Seq stream. |
| `SEQ_API_KEY` | none | Seq API key. |
| `SEQ_MAX_BATCHING_TIME_MS` | pino-seq default | Seq batching window. |
| `SEQ_EVENT_SIZE_LIMIT` | pino-seq default | Per-event byte cap. |
| `SEQ_BATCH_SIZE_LIMIT` | pino-seq default | Per-batch byte cap. |

`outcomeLevels`, `seqLevel`, `stdoutAsync`, `redactRemove`, `redactCensor`, `base`, `serializers` and `destination` have **no** env var. If one must vary per environment, read your own variable and pass it in:

```js
createLogger({ seqLevel: process.env.MY_SEQ_LEVEL });
```

Misconfiguration never crashes your app. A missing service name falls back to `unknown` (tag `[UNK]`) with one stderr warning, and production combined with pretty output or `debug` / `trace` levels also warns once.

## Output formats

| Mode | When | Result |
| --- | --- | --- |
| Pretty | `pretty` is `true` (default outside production) | Colored, human-readable console lines. |
| JSON | production, or `pretty: false` | One JSON line per event on stdout. |
| Seq | `SEQ_SERVER_URL` is set | Batched ingestion in addition to stdout. |

Pretty console and Seq can run at the same time, which is handy for checking a Seq pipeline locally.

### Message format

Every message is prefixed with `[APP] · `: the first three letters of the service name, uppercased and padded with `*` (`ap` → `AP*`), or `UNK` when unknown. Write the message itself in sentence case (`Order created`) and pass variable data as fields, never inside the string.

### Log levels

| Level | Use |
| --- | --- |
| `info` | Wide events and lifecycle moments (startup, shutdown). |
| `error` | Unexpected failures, always with `err`. |
| `warn` | Sparingly; a warning nobody acts on is noise. |
| `debug` / `trace` | Local development only. |

If you reach for `debug` to understand a request, add a field to the wide event instead.

### Seq

Run Seq locally:

```bash
docker run --name seq -d --restart unless-stopped -e ACCEPT_EULA=Y -p 5341:80 datalust/seq:latest
```

```bash
export SEQ_SERVER_URL=http://localhost:5341
```

`msg` becomes the Seq message template (`@mt`), so identical messages group together. Serialized errors become Seq exceptions (`@x`). Level mapping:

| pino | Seq |
| --- | --- |
| `trace` | Verbose |
| `debug` | Debug |
| `info` | Information |
| `warn` | Warning |
| `error` | Error |
| `fatal` | Fatal |
