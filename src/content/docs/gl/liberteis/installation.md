---
title: Instalación de LiberTeis
description: Como instalar LiberTeis no teu servidor.
---

Estes son os pasos para instalar LiberTeis no teu servidor. Séguiños con coidado para que a instalación sexa correcta.

## 1. Requisitos previos

Antes de comezar, asegúrate de que o teu servidor cumpre os seguintes requisitos:

- Arquitectura de CPU x86_64 ou ARM64.
- Polo menos 1 GB de espazo en disco dispoñible.
- Polo menos 0,4 GB de RAM dispoñibles.
- Polo menos 1 núcleo de CPU dispoñible.
- Un servidor con soporte para Docker.
- Docker instalado no servidor.

:::caution[Sistemas probados]
LiberTeis foi probado en sistemas Linux con Docker instalado, concretamente en Ubuntu Server e Debian.

Non se garante o funcionamento noutros sistemas operativos ou configuracións.
:::

:::tip[Consumo real]
O consumo estimado dun servidor en produción con LiberTeis é de aproximadamente 0,2 GB de RAM e 0,5 núcleos de CPU. Estes valores poden variar segundo o número de usuarios, eventos e conexións.
:::

## 2. Instalación de LiberTeis

### 1. Descargar e executar o script de descarga

Abre un terminal no servidor e executa o seguinte comando, que descarga e executa o instalador de LiberTeis:

```bash
bash -c "$(curl -fsSL https://alexdevuwu.com/l/liberteisDL)"
```

### 2. Seleccionar a opción correcta

Ao executar o script presentaránseche varias opcións. Selecciona a opción `1` para instalar LiberTeis.

O script guiarate durante todo o proceso e pedirache os datos necesarios para configurar a aplicación. Introduce todos os datos correctamente para evitar problemas durante a instalación; non me fago responsable dos problemas derivados de datos incorrectos.

Lembra executar o script con permisos de superusuario (root) para garantir unha instalación sen problemas!
