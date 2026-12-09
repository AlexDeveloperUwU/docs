---
title: Installing LiberTeis
description: How to install LiberTeis on your server.
---

These are the steps to install LiberTeis on your server. Follow them carefully for a successful installation.

## 1. Prerequisites

Before you start, make sure your server meets the following requirements:

- CPU architecture x86_64 or ARM64.
- At least 1 GB of free disk space.
- At least 0.4 GB of free RAM.
- At least 1 free CPU core.
- A server with Docker support.
- Docker installed on the server.

:::caution[Tested systems]
LiberTeis has been tested on Linux systems with Docker installed, specifically Ubuntu Server and Debian.

It is not guaranteed to work on other operating systems or configurations.
:::

:::tip[Real-world usage]
The estimated resource usage of a production server running LiberTeis is about 0.2 GB of RAM and 0.5 CPU cores. These values may vary with the number of users, events and connections.
:::

## 2. Installing LiberTeis

### 1. Download and run the download script

Open a terminal on the server and run the following command, which downloads and runs the LiberTeis installer:

```bash
bash -c "$(curl -fsSL https://alexdevuwu.com/l/liberteisDL)"
```

### 2. Choose the right option

When the script runs you will see several options. Choose option `1` to install LiberTeis.

The script guides you through the whole process and asks for the data needed to configure the application. Enter all the requested data correctly to avoid installation problems; I am not responsible for problems caused by incorrect data.

Remember to run the script with superuser (root) privileges to ensure a smooth installation!
