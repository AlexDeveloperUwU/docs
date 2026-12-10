---
title: Configuración
description: Los ajustes que puede cambiar un administrador en LiberTeis, incluido el servidor de correo.
---

Los administradores cambian los ajustes de la aplicación en la página de ajustes del panel. Los ajustes se guardan en la base de datos y se aplican al guardarlos.

:::note[Etiquetas de la interfaz]
La interfaz usa los nombres de los ajustes en el idioma elegido. En las tablas aparece también el nombre interno (`appName`, `mailHostPort`...) para que puedas identificarlos.
:::

## Ajustes generales

| Ajuste | Valor por defecto | Qué hace |
| --- | --- | --- |
| **Nombre de la aplicación** (`appName`) | `EvenTeis` | Nombre que se muestra en la interfaz. |
| **Dominio** (`domain`) | `http://localhost:3000` | Dirección pública de la app, como `https://example.com`. |
| **Activar fines de semana** (`enableWeekends`) | Desactivado | Muestra sábados y domingos en el calendario y permite reservar eventos esos días. |
| **Favicon** (`favicon`) | Vacío | URL del icono que se muestra en la pestaña del navegador. Déjalo vacío para usar el icono por defecto. |

:::caution[Configura el dominio]
El dominio por defecto apunta a `localhost`. Cámbialo por la dirección con la que la gente accede a LiberTeis antes de activar el correo, porque los enlaces de los mensajes de restablecimiento de contraseña y de inicio de sesión por correo se construyen a partir de él.
:::

## Ajustes de correo

LiberTeis envía correos al crear cuentas, al modificarlas, al restablecer contraseñas y con los enlaces de inicio de sesión. El envío está desactivado hasta que lo actives.

| Ajuste | Qué hace |
| --- | --- |
| **Servidor SMTP** (`mailHostPort`) | Servidor y puerto, por ejemplo `smtp.example.com:587`. |
| **Conexión segura (TLS)** (`mailSecure`) | Actívala solo para el puerto 465. Déjala desactivada para el 587, donde STARTTLS se negocia automáticamente. |
| **Usuario SMTP** (`mailUser`) | Cuenta con la que se inicia sesión en el servidor SMTP. |
| **Contraseña SMTP** (`mailPassword`) | Contraseña de esa cuenta. Se guarda cifrada. Deja el campo vacío para conservar la contraseña actual. |
| **Dirección de origen** (`mailFromAddress`) | Remitente de todos los correos. |
| **Activar correo** (`mailEnabled`) | Interruptor general del envío. |

:::note[Instalaciones existentes]
Si una instalación ya tenía rellenos el servidor SMTP, el usuario y la contraseña cuando se actualizó a una versión con el interruptor de correo, este empieza activado. En caso contrario empieza desactivado.
:::

## Siguientes pasos

- [Uso](/es/liberteis/usage/)
