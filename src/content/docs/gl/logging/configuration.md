---
title: Configuración
description: Todas as opcións, variables de contorna e formatos de saída do paquete de logging.
---

A precedencia é sempre: **opción explícita → variable de contorna → valor autodetectado → valor por defecto**.

## Opcións

Todas pásanse a `createLogger(options)`.

| Opción | Tipo | Por defecto | Descrición |
| --- | --- | --- | --- |
| `service` | string | `SERVICE_NAME` → nome en `package.json` → `unknown` | Nome do servizo (`@service`) e orixe da etiqueta da mensaxe. |
| `level` | string | `LOG_LEVEL`, se non `info` (produción) / `debug` | Nivel mínimo: `trace`, `debug`, `info`, `warn`, `error`, `fatal`. |
| `environment` | string | `NODE_ENV`, se non `development` | Define `@environment`. |
| `version` | string | `SERVICE_VERSION` → versión de `package.json` → `unknown` | Define `@version`. |
| `instanceId` | string | `HOSTNAME` → `os.hostname()` → UUID aleatorio | Define `@instance_id`. |
| `pretty` | boolean | `LOG_PRETTY`, se non `true` salvo en produción | Consola con formato (precisa `pino-pretty`). |
| `seq` | object | activo só se hai URL de servidor | Axustes do fluxo a Seq, ver abaixo. |
| `seqLevel` | string | `info` (dev) / `warn` (produción) | Nivel mínimo enviado a Seq. |
| `outcomeLevels` | object | ver [Resultados](/gl/logging/usage/#resultados) | Cambios do nivel de pino por resultado. |
| `redact` | string[] | ningún | Rutas de redacción extra, unidas ás por defecto. |
| `redactRemove` | string[] | ningún | Rutas de redacción por defecto que se quitan a propósito. |
| `redactCensor` | string \| function | máscara proporcional | Valor de substitución, ou `(value, path) => string`. |
| `base` | object | ningún | Campos extra engadidos a cada evento. |
| `serializers` | object | ningún | Serializadores de pino extra, sobre os por defecto. |
| `destination` | Writable | ningún | Destino propio (para probas). Omite todos os fluxos. |
| `stdoutAsync` | boolean | `true` | Stdout sen bloqueo. |

`@node_version` (`process.version`) inclúese sempre en todos os eventos.

### Opcións de Seq

| Opción | Variable de contorna | Descrición |
| --- | --- | --- |
| `seq.serverUrl` | `SEQ_SERVER_URL` | Endpoint de Seq, por exemplo `http://localhost:5341`. Ao definilo actívase Seq. |
| `seq.apiKey` | `SEQ_API_KEY` | Clave de API opcional. |
| `seq.maxBatchingTime` | `SEQ_MAX_BATCHING_TIME_MS` | Tempo máximo que se retén un lote antes de envialo (ms). |
| `seq.eventSizeLimit` | `SEQ_EVENT_SIZE_LIMIT` | Límite de bytes por evento. |
| `seq.batchSizeLimit` | `SEQ_BATCH_SIZE_LIMIT` | Límite de bytes por lote. |
| `seq.onError` | ningunha | Manexador de fallos de entrega. **Nunca rexistres dentro del** (risco de recursión). |
| `seq.additionalProperties` | ningunha | Propiedades engadidas a cada evento de Seq. |
| `seq.logOtherAs` | ningunha | Nivel de Seq para saída sen estrutura (`Verbose` … `Fatal`). |

Calquera outra opción de [`seq-logging`](https://github.com/datalust/seq-logging) pásase sen tocar.

## Variables de contorna

| Variable | Por defecto | Propósito |
| --- | --- | --- |
| `SERVICE_NAME` | de `package.json` | Nome do servizo. |
| `LOG_LEVEL` | `info` (produción) / `debug` | Nivel mínimo de log. |
| `NODE_ENV` | `development` | Contorna; define os valores por defecto de formato e nivel. |
| `SERVICE_VERSION` | de `package.json` | `@version`. |
| `HOSTNAME` | `os.hostname()` | `@instance_id`. |
| `LOG_PRETTY` | activo salvo en produción | `1`, `true`, `0` ou `false`. |
| `LOG_REDACT_PATHS` | ningún | Rutas separadas por comas que se **engaden** a `redact`. |
| `SEQ_SERVER_URL` | ningún | Activa o fluxo a Seq. |
| `SEQ_API_KEY` | ningún | Clave de API de Seq. |
| `SEQ_MAX_BATCHING_TIME_MS` | o de pino-seq | Xanela de lotes de Seq. |
| `SEQ_EVENT_SIZE_LIMIT` | o de pino-seq | Límite de bytes por evento. |
| `SEQ_BATCH_SIZE_LIMIT` | o de pino-seq | Límite de bytes por lote. |

`outcomeLevels`, `seqLevel`, `stdoutAsync`, `redactRemove`, `redactCensor`, `base`, `serializers` e `destination` **non** teñen variable de contorna. Se unha debe variar por contorna, le a túa propia variable e pásaa:

```js
createLogger({ seqLevel: process.env.MY_SEQ_LEVEL });
```

Unha mala configuración nunca tumba a túa aplicación. Se falta o nome do servizo úsase `unknown` (etiqueta `[UNK]`) cun único aviso por stderr, e produción xunto con saída con formato ou niveis `debug` / `trace` tamén avisa unha vez.

## Formatos de saída

| Modo | Cando | Resultado |
| --- | --- | --- |
| Con formato | `pretty` é `true` (por defecto fóra de produción) | Liñas de consola con cor e lexibles. |
| JSON | produción, ou `pretty: false` | Unha liña JSON por evento en stdout. |
| Seq | `SEQ_SERVER_URL` definido | Ingesta por lotes ademais de stdout. |

A consola con formato e Seq poden funcionar á vez, útil para probar un pipeline de Seq en local.

### Formato da mensaxe

Cada mensaxe leva o prefixo `[APP] · `: as tres primeiras letras do nome do servizo, en maiúsculas e cubertas con `*` (`ap` → `AP*`), ou `UNK` se se descoñece. Escribe a mensaxe en minúscula salvo a primeira letra (`Order created`) e pasa os datos variables como campos, nunca dentro do texto.

### Niveis de log

| Nivel | Uso |
| --- | --- |
| `info` | Eventos anchos e momentos do ciclo de vida (arrinque, peche). |
| `error` | Fallos inesperados, sempre con `err`. |
| `warn` | Con moderación; un aviso que ninguén atende é ruído. |
| `debug` / `trace` | Só desenvolvemento local. |

Se recorres a `debug` para entender unha petición, engade mellor un campo ao evento ancho.

### Seq

Executa Seq en local:

```bash
docker run --name seq -d --restart unless-stopped -e ACCEPT_EULA=Y -p 5341:80 datalust/seq:latest
```

```bash
export SEQ_SERVER_URL=http://localhost:5341
```

`msg` pasa a ser o modelo de mensaxe de Seq (`@mt`), así que as mensaxes idénticas agrúpanse. Os erros serializados convértense en excepcións de Seq (`@x`). Correspondencia de niveis:

| pino | Seq |
| --- | --- |
| `trace` | Verbose |
| `debug` | Debug |
| `info` | Information |
| `warn` | Warning |
| `error` | Error |
| `fatal` | Fatal |
