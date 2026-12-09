---
title: Updating LiberTeis
description: How to update LiberTeis on your server.
---

These are the steps to update LiberTeis on your server. Follow them carefully for a successful update.

## 1. Prerequisites

Your server must meet the same [installation requirements](/liberteis/installation/#1-prerequisites).

## 2. Updating LiberTeis

### 1. Download and run the update script

Open a terminal on the server and run the following command, which downloads and runs the LiberTeis updater:

```bash
bash -c "$(curl -fsSL https://alexdevuwu.com/l/liberteisDL)"
```

### 2. Choose the right option

When the script runs you will see several options. Choose option `2` to update LiberTeis.

The script guides you through the whole process and reuses the existing configuration to update the application.

Remember to run the script with superuser (root) privileges to ensure a smooth update!
