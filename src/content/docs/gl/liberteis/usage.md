---
title: Uso
description: Como iniciar sesión en LiberTeis, que pode facer cada rol e como reservar eventos.
---

Esta páxina explica como se usa LiberTeis unha vez instalado. As etiquetas dos menús seguen o idioma que elixas; o galego é o idioma por defecto.

## Iniciar sesión

Na páxina de inicio de sesión eliges un método:

- **Correo e contrasinal.**
- **Ligazón por correo.** LiberTeis envíache unha ligazón dun só uso que inicia a túa sesión. A ligazón caduca aos 15 minutos. Se é inválida ou caducou, aparece unha páxina de erro onde podes pedir unha nova.

Se esqueces o contrasinal, pide unha ligazón de restablecemento desde a páxina de inicio de sesión. As dúas opcións precisan o [correo activado](/gl/liberteis/configuration/#axustes-de-correo).

As solicitudes limítanse por enderezo IP: 10 inicios de sesión e 5 solicitudes de restablecemento ou de ligazón por correo cada 15 minutos. Unha sesión dura 7 días.

:::note[Primeira persoa administradora]
O primeiro arranque crea unha conta de administración co correo `admin@lolcat.host`. O seu contrasinal é o contido de `data/secrets/adminaccount.key` no servidor.
:::

## Roles

Cada usuario ten un rol. Un rol superior inclúe todo o que poden facer os inferiores.

| Rol | Pode |
| --- | --- |
| Usuario normal | Crear e xestionar eventos e reservas, e editar o seu propio perfil. |
| Xestor | O anterior, ademais de xestionar espazos e categorías e ver a lista de usuarios. |
| Administrador | O anterior, ademais de crear e desactivar usuarios e cambiar os [axustes](/gl/liberteis/configuration/). |

Os usuarios novos reciben por correo un contrasinal xerado. Non podes cambiar o teu propio rol.

## Espazos e categorías

Un espazo é un lugar onde se celebran eventos, con nome, ubicación e notas opcionais. Unha categoría agrupa eventos e indica os espazos que poden usar. Os xestores crean ambos.

## Eventos

Un evento ten título, descrición, duración (30 minutos por defecto), categoría e unha imaxe de portada opcional de ata 5 MB.

## Reservas

Unha reserva sitúa un evento nun espazo nunha data e hora. O espazo debe pertencer á categoría do evento; se non, LiberTeis rexeita a reserva.

Para repetir unha reserva, indica unha data de inicio, unha data de fin e os días da semana cunha hora para cada un. LiberTeis crea unha reserva por cada día que coincide e enlázaas como un grupo. Ao editar ou activar ou desactivar unha reserva eliges se o cambio afecta a unha soa (`single`) ou a todo o grupo (`group`).

Unha reserva pode estar activa ou cancelada.

## A pantalla da biblioteca

Abre `/info/screen` no dispositivo da pantalla. A páxina non precisa inicio de sesión. Amosa as reservas dos próximos sete días, cambia de evento cada 10 segundos, amosa o reloxo e recarga os datos cada 5 minutos.

## Seguintes pasos

- [Configuración](/gl/liberteis/configuration/)
