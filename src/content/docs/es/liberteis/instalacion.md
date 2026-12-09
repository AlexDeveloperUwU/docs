---
title: Instalación de LiberTeis
description: Cómo instalar LiberTeis en tu servidor.
---

Estos son los pasos para instalar LiberTeis en tu servidor. Síguelos con cuidado para que la instalación sea correcta.

## 1. Requisitos previos

Antes de empezar, asegúrate de que tu servidor cumple los siguientes requisitos:

- Arquitectura de CPU x86_64 o ARM64.
- Al menos 1 GB de espacio en disco disponible.
- Al menos 0,4 GB de RAM disponibles.
- Al menos 1 núcleo de CPU disponible.
- Un servidor con soporte para Docker.
- Docker instalado en el servidor.

:::caution[Sistemas probados]
LiberTeis ha sido probado en sistemas Linux con Docker instalado, concretamente en Ubuntu Server y Debian.

No se garantiza el funcionamiento en otros sistemas operativos o configuraciones.
:::

:::tip[Consumo real]
El consumo estimado de un servidor en producción con LiberTeis es de aproximadamente 0,2 GB de RAM y 0,5 núcleos de CPU. Estos valores pueden variar según el número de usuarios, eventos y conexiones.
:::

## 2. Instalación de LiberTeis

### 1. Descargar y ejecutar el script de descarga

Abre una terminal en el servidor y ejecuta el siguiente comando, que descarga y ejecuta el instalador de LiberTeis:

```bash
bash -c "$(curl -fsSL https://alexdevuwu.com/l/liberteisDL)"
```

### 2. Seleccionar la opción correcta

Al ejecutar el script se te presentarán varias opciones. Selecciona la opción `1` para instalar LiberTeis.

El script te guiará durante todo el proceso y te pedirá los datos necesarios para configurar la aplicación. Introduce todos los datos correctamente para evitar problemas durante la instalación; no me hago responsable de los problemas derivados de datos incorrectos.

¡Recuerda ejecutar el script con permisos de superusuario (root) para garantizar una instalación sin problemas!
