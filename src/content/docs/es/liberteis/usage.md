---
title: Uso
description: Cómo iniciar sesión en LiberTeis, qué puede hacer cada rol y cómo reservar eventos.
---

Esta página explica cómo se usa LiberTeis una vez instalado. Las etiquetas de los menús siguen el idioma que elijas; el gallego es el idioma por defecto.

## Iniciar sesión

En la página de inicio de sesión eliges un método:

- **Correo y contraseña.**
- **Enlace por correo.** LiberTeis te envía un enlace de un solo uso que inicia tu sesión. El enlace caduca a los 15 minutos. Si es inválido o ha caducado, aparece una página de error donde puedes pedir uno nuevo.

Si olvidas la contraseña, pide un enlace de restablecimiento desde la página de inicio de sesión. Ambas opciones necesitan el [correo activado](/es/liberteis/configuration/#ajustes-de-correo).

Las solicitudes se limitan por dirección IP: 10 inicios de sesión y 5 solicitudes de restablecimiento o de enlace por correo cada 15 minutos. Una sesión dura 7 días.

:::note[Primer administrador]
El primer arranque crea una cuenta de administrador con el correo `admin@lolcat.host`. Su contraseña es el contenido de `data/secrets/adminaccount.key` en el servidor.
:::

## Roles

Cada usuario tiene un rol. Un rol superior incluye todo lo que pueden hacer los inferiores.

| Rol | Puede |
| --- | --- |
| Usuario normal | Crear y gestionar eventos y reservas, y editar su propio perfil. |
| Gestor | Lo anterior, además de gestionar espacios y categorías y ver la lista de usuarios. |
| Administrador | Lo anterior, además de crear y desactivar usuarios y cambiar los [ajustes](/es/liberteis/configuration/). |

Los usuarios nuevos reciben por correo una contraseña generada. No puedes cambiar tu propio rol.

## Espacios y categorías

Un espacio es un lugar donde se celebran eventos, con nombre, ubicación y notas opcionales. Una categoría agrupa eventos e indica los espacios que pueden usar. Los gestores crean ambos.

## Eventos

Un evento tiene título, descripción, duración (30 minutos por defecto), categoría y una imagen de portada opcional de hasta 5 MB.

## Reservas

Una reserva sitúa un evento en un espacio en una fecha y hora. El espacio debe pertenecer a la categoría del evento; si no, LiberTeis rechaza la reserva.

Para repetir una reserva, indica una fecha de inicio, una fecha de fin y los días de la semana con una hora para cada uno. LiberTeis crea una reserva por cada día que coincide y las enlaza como un grupo. Al editar o activar o desactivar una reserva eliges si el cambio afecta a una sola (`single`) o a todo el grupo (`group`).

Una reserva puede estar activa o cancelada.

## La pantalla de la biblioteca

Abre `/info/screen` en el dispositivo de la pantalla. La página no necesita inicio de sesión. Muestra las reservas de los próximos siete días, cambia de evento cada 10 segundos, muestra el reloj y recarga los datos cada 5 minutos.

## Siguientes pasos

- [Configuración](/es/liberteis/configuration/)
