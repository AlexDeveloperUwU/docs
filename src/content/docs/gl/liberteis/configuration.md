---
title: Configuración
description: Os axustes que pode cambiar unha persoa administradora en LiberTeis, incluído o servidor de correo.
---

As persoas administradoras cambian os axustes da aplicación na páxina de axustes do panel. Os axustes gárdanse na base de datos e aplícanse ao gardalos.

:::note[Etiquetas da interface]
A interface usa os nomes dos axustes no idioma elixido. Nas táboas aparece tamén o nome interno (`appName`, `mailHostPort`...) para que poidas identificalos.
:::

## Axustes xerais

| Axuste | Valor por defecto | Que fai |
| --- | --- | --- |
| **Nome da aplicación** (`appName`) | `EvenTeis` | Nome que se amosa na interface. |
| **Dominio** (`domain`) | `http://localhost:3000` | Enderezo público da app, como `https://example.com`. |
| **Activar fins de semana** (`enableWeekends`) | Desactivado | Amosa sábados e domingos no calendario e permite reservar eventos eses días. |
| **Favicon** (`favicon`) | Baleiro | URL da icona que se amosa na lapela do navegador. Déixao baleiro para usar a icona por defecto. |

:::caution[Configura o dominio]
O dominio por defecto apunta a `localhost`. Cámbiao polo enderezo co que a xente accede a LiberTeis antes de activar o correo, porque as ligazóns das mensaxes de restablecemento do contrasinal e de inicio de sesión por correo constrúense a partir del.
:::

## Axustes de correo

LiberTeis envía correos ao crear contas, ao modificalas, ao restablecer contrasinais e coas ligazóns de inicio de sesión. O envío está desactivado ata que o actives.

| Axuste | Que fai |
| --- | --- |
| **Servidor SMTP** (`mailHostPort`) | Servidor e porto, por exemplo `smtp.example.com:587`. |
| **Conexión segura (TLS)** (`mailSecure`) | Actívaa só para o porto 465. Déixaa desactivada para o 587, onde STARTTLS se negocia automaticamente. |
| **Usuario SMTP** (`mailUser`) | Conta coa que se inicia sesión no servidor SMTP. |
| **Contrasinal SMTP** (`mailPassword`) | Contrasinal desa conta. Gárdase cifrado. Deixa o campo baleiro para manter o contrasinal actual. |
| **Enderezo de orixe** (`mailFromAddress`) | Remitente de todos os correos. |
| **Activar correo** (`mailEnabled`) | Interruptor xeral do envío. |

:::note[Instalacións existentes]
Se unha instalación xa tiña cubertos o servidor SMTP, o usuario e o contrasinal cando se actualizou a unha versión co interruptor de correo, este comeza activado. En caso contrario comeza desactivado.
:::

## Seguintes pasos

- [Uso](/gl/liberteis/usage/)
