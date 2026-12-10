---
title: LiberTeis
description: Una pequeña web para gestionar los eventos de la biblioteca del IES de Teis.
---

## ¿Qué es LiberTeis?

LiberTeis es una pequeña web que permite gestionar los eventos de la biblioteca del IES de Teis, aunque se puede aplicar en otros ámbitos.

Nace de una idea de una de mis profesoras, Marta Rey, quien me comentó en la cena del último día de clase del primer trimestre que querían una aplicación sencilla que permitiese a los profesores cargar la información de un evento o actividad junto a una miniatura y mostrarla en las distintas pantallas instaladas en la biblioteca. Me dio así la oportunidad de plantear cómo podría llevarse a cabo.

Después preparé varias imágenes a modo de concepto: la estructura interna de la base de datos, las rutas de la web y las distintas vistas del usuario. Cuando tuve la motivación suficiente, empecé a desarrollar la aplicación por mi cuenta con las tecnologías que manejo.

El resultado es la aplicación que puedes encontrar, descargar y ejecutar [en este repositorio](https://github.com/AlexDeveloperUwU/liberteis), y que está desplegada en un servidor para su uso en el instituto.

## Características clave

- Eventos con descripción, duración, categoría e imagen de portada.
- Reservas que sitúan un evento en un espacio en una fecha, una sola vez o repetidas en los días de la semana elegidos.
- Espacios y categorías, donde cada categoría define los espacios que pueden usar sus eventos.
- Vista de calendario y de tabla para las reservas, y tablas para eventos, espacios, categorías y usuarios.
- Una página pública para las pantallas (`/info/screen`) que muestra las reservas de los próximos siete días.
- Tres roles de usuario: normal, gestor y administrador.
- Inicio de sesión con correo y contraseña o con un enlace de un solo uso por correo, y restablecimiento de contraseña por correo.
- Traducciones disponibles al gallego, español e inglés.

## Siguientes pasos

| Quiero... | Lee |
| --- | --- |
| Instalar LiberTeis en mi servidor | [Instalar LiberTeis](/es/liberteis/installation/) |
| Actualizar una instalación existente | [Actualizar LiberTeis](/es/liberteis/update/) |
| Configurar el nombre de la app, los fines de semana o el correo | [Configuración](/es/liberteis/configuration/) |
| Saber qué puede hacer cada rol y cómo reservar un evento | [Uso](/es/liberteis/usage/) |

## Autor

- [@AlexDeveloperUwU](https://www.github.com/AlexDeveloperUwU)
