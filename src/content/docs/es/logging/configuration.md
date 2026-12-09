---
title: Configuración
description: Todas las opciones, variables de entorno y formatos de salida del paquete de logging.
---

La precedencia es siempre: **opción explícita → variable de entorno → valor autodetectado → valor por defecto**.

## Opciones

Todas se pasan a `createLogger(options)`.

| Opción | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `service` | string | `SERVICE_NAME` → nombre en `package.json` → `unknown` | Nombre del servicio (`@service`) y origen de la etiqueta del mensaje. |
| `level` | string | `LOG_LEVEL`, si no `info` (producción) / `debug` | Nivel mínimo: `trace`, `debug`, `info`, `warn`, `error`, `fatal`. |
| `environment` | string | `NODE_ENV`, si no `development` | Define `@environment`. |
| `version` | string | `SERVICE_VERSION` → versión de `package.json` → `unknown` | Define `@version`. |
| `instanceId` | string | `HOSTNAME` → `os.hostname()` → UUID aleatorio | Define `@instance_id`. |
| `pretty` | boolean | `LOG_PRETTY`, si no `true` salvo en producción | Consola con formato (necesita `pino-pretty`). |
| `seq` | object | activo solo si hay URL de servidor | Ajustes del flujo a Seq, ver abajo. |
| `seqLevel` | string | `info` (dev) / `warn` (producción) | Nivel mínimo enviado a Seq. |
| `outcomeLevels` | object | ver [Resultados](/es/logging/usage/#resultados) | Cambios del nivel de pino por resultado. |
| `redact` | string[] | ninguno | Rutas de redacción extra, unidas a las de por defecto. |
| `redactRemove` | string[] | ninguno | Rutas de redacción por defecto que se quitan a propósito. |
| `redactCensor` | string \| function | máscara proporcional | Valor de reemplazo, o `(value, path) => string`. |
| `base` | object | ninguno | Campos extra añadidos a cada evento. |
| `serializers` | object | ninguno | Serializadores de pino extra, sobre los de por defecto. |
| `destination` | Writable | ninguno | Destino propio (para pruebas). Omite todos los flujos. |
| `stdoutAsync` | boolean | `true` | Stdout sin bloqueo. |

`@node_version` (`process.version`) se incluye siempre en todos los eventos.

### Opciones de Seq

| Opción | Variable de entorno | Descripción |
| --- | --- | --- |
| `seq.serverUrl` | `SEQ_SERVER_URL` | Endpoint de Seq, por ejemplo `http://localhost:5341`. Al definirlo se activa Seq. |
| `seq.apiKey` | `SEQ_API_KEY` | Clave de API opcional. |
| `seq.maxBatchingTime` | `SEQ_MAX_BATCHING_TIME_MS` | Tiempo máximo que se retiene un lote antes de enviarlo (ms). |
| `seq.eventSizeLimit` | `SEQ_EVENT_SIZE_LIMIT` | Límite de bytes por evento. |
| `seq.batchSizeLimit` | `SEQ_BATCH_SIZE_LIMIT` | Límite de bytes por lote. |
| `seq.onError` | ninguna | Manejador de fallos de entrega. **Nunca registres dentro de él** (riesgo de recursión). |
| `seq.additionalProperties` | ninguna | Propiedades añadidas a cada evento de Seq. |
| `seq.logOtherAs` | ninguna | Nivel de Seq para salida sin estructura (`Verbose` … `Fatal`). |

Cualquier otra opción de [`seq-logging`](https://github.com/datalust/seq-logging) se pasa sin tocar.

## Variables de entorno

| Variable | Por defecto | Propósito |
| --- | --- | --- |
| `SERVICE_NAME` | de `package.json` | Nombre del servicio. |
| `LOG_LEVEL` | `info` (producción) / `debug` | Nivel mínimo de log. |
| `NODE_ENV` | `development` | Entorno; define los valores por defecto de formato y nivel. |
| `SERVICE_VERSION` | de `package.json` | `@version`. |
| `HOSTNAME` | `os.hostname()` | `@instance_id`. |
| `LOG_PRETTY` | activo salvo en producción | `1`, `true`, `0` o `false`. |
| `LOG_REDACT_PATHS` | ninguno | Rutas separadas por comas que se **añaden** a `redact`. |
| `SEQ_SERVER_URL` | ninguno | Activa el flujo a Seq. |
| `SEQ_API_KEY` | ninguno | Clave de API de Seq. |
| `SEQ_MAX_BATCHING_TIME_MS` | el de pino-seq | Ventana de lotes de Seq. |
| `SEQ_EVENT_SIZE_LIMIT` | el de pino-seq | Límite de bytes por evento. |
| `SEQ_BATCH_SIZE_LIMIT` | el de pino-seq | Límite de bytes por lote. |

`outcomeLevels`, `seqLevel`, `stdoutAsync`, `redactRemove`, `redactCensor`, `base`, `serializers` y `destination` **no** tienen variable de entorno. Si una debe variar por entorno, lee tu propia variable y pásala:

```js
createLogger({ seqLevel: process.env.MY_SEQ_LEVEL });
```

Una mala configuración nunca tumba tu aplicación. Si falta el nombre del servicio se usa `unknown` (etiqueta `[UNK]`) con un único aviso por stderr, y producción junto con salida con formato o niveles `debug` / `trace` también avisa una vez.

## Formatos de salida

| Modo | Cuándo | Resultado |
| --- | --- | --- |
| Con formato | `pretty` es `true` (por defecto fuera de producción) | Líneas de consola con color y legibles. |
| JSON | producción, o `pretty: false` | Una línea JSON por evento en stdout. |
| Seq | `SEQ_SERVER_URL` definido | Ingesta por lotes además de stdout. |

La consola con formato y Seq pueden funcionar a la vez, útil para probar un pipeline de Seq en local.

### Formato del mensaje

Cada mensaje lleva el prefijo `[APP] · `: las tres primeras letras del nombre del servicio, en mayúsculas y rellenas con `*` (`ap` → `AP*`), o `UNK` si se desconoce. Escribe el mensaje en minúscula salvo la primera letra (`Order created`) y pasa los datos variables como campos, nunca dentro del texto.

### Niveles de log

| Nivel | Uso |
| --- | --- |
| `info` | Eventos anchos y momentos del ciclo de vida (arranque, cierre). |
| `error` | Fallos inesperados, siempre con `err`. |
| `warn` | Con moderación; un aviso que nadie atiende es ruido. |
| `debug` / `trace` | Solo desarrollo local. |

Si recurres a `debug` para entender una petición, añade mejor un campo al evento ancho.

### Seq

Ejecuta Seq en local:

```bash
docker run --name seq -d --restart unless-stopped -e ACCEPT_EULA=Y -p 5341:80 datalust/seq:latest
```

```bash
export SEQ_SERVER_URL=http://localhost:5341
```

`msg` pasa a ser la plantilla de mensaje de Seq (`@mt`), así que los mensajes idénticos se agrupan. Los errores serializados se convierten en excepciones de Seq (`@x`). Correspondencia de niveles:

| pino | Seq |
| --- | --- |
| `trace` | Verbose |
| `debug` | Debug |
| `info` | Information |
| `warn` | Warning |
| `error` | Error |
| `fatal` | Fatal |
