---
title: Configuration
description: The settings an administrator can change in LiberTeis, including the email server.
---

Administrators change the application settings in the settings page of the dashboard. Settings are stored in the database and take effect when you save them.

## General settings

| Setting | Default | What it does |
| --- | --- | --- |
| **Application name** (`appName`) | `EvenTeis` | Name shown in the interface. |
| **Domain** (`domain`) | `http://localhost:3000` | Public address of the app, such as `https://example.com`. |
| **Enable weekends** (`enableWeekends`) | Off | Shows Saturdays and Sundays in the calendar and lets you book events on those days. |
| **Favicon** (`favicon`) | Empty | URL of the icon shown in the browser tab. Leave it empty to use the default icon. |

:::caution[Set the domain]
The default domain points to `localhost`. Change it to the address people use to reach LiberTeis before you enable email, because the links in password reset and email login messages are built from it.
:::

## Email settings

LiberTeis sends emails for new accounts, account changes, password resets and email login links. Sending is off until you turn it on.

| Setting | What it does |
| --- | --- |
| **SMTP server** (`mailHostPort`) | Server and port, for example `smtp.example.com:587`. |
| **Secure connection (TLS)** (`mailSecure`) | Turn it on only for port 465. Leave it off for port 587, where STARTTLS is negotiated automatically. |
| **SMTP username** (`mailUser`) | Account used to sign in to the SMTP server. |
| **SMTP password** (`mailPassword`) | Password for that account. It is stored encrypted. Leave the field empty to keep the current password. |
| **From address** (`mailFromAddress`) | Sender address of every email. |
| **Enable e-mail** (`mailEnabled`) | Master switch for sending. |

:::note[Existing installations]
If an installation already had the SMTP server, user and password filled in when it was updated to a version with the **Enable e-mail** switch, the switch starts on. Otherwise it starts off.
:::

## Next steps

- [Usage](/liberteis/usage/)
