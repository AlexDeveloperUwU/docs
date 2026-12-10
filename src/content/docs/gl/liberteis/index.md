---
title: LiberTeis
description: Unha pequena web para xestionar os eventos da biblioteca do IES de Teis.
---

## Que é LiberTeis?

LiberTeis é unha pequena web que permite xestionar os eventos da biblioteca do IES de Teis, aínda que se pode aplicar noutros ámbitos.

Nace dunha idea dunha das miñas profesoras, Marta Rey, quen me comentou na cea do último día de clase do primeiro trimestre que querían unha aplicación sinxela que permitise aos profesores cargar a información dun evento ou actividade xunto cunha miniatura e amosala nas distintas pantallas instaladas na biblioteca. Deume así a oportunidade de plantexar como se podería levar a cabo.

Despois preparei varias imaxes a modo de concepto: a estrutura interna da base de datos, as rutas da web e as distintas vistas do usuario. Cando tiven a motivación suficiente, comecei a desenvolver a aplicación pola miña conta coas tecnoloxías que manexo.

O resultado é a aplicación que podes atopar, descargar e executar [neste repositorio](https://github.com/AlexDeveloperUwU/liberteis), e que está despregada nun servidor para o seu uso no instituto.

## Características clave

- Eventos con descrición, duración, categoría e imaxe de portada.
- Reservas que sitúan un evento nun espazo nunha data, unha soa vez ou repetidas nos días da semana elixidos.
- Espazos e categorías, onde cada categoría define os espazos que poden usar os seus eventos.
- Vista de calendario e de táboa para as reservas, e táboas para eventos, espazos, categorías e usuarios.
- Unha páxina pública para as pantallas (`/info/screen`) que amosa as reservas dos próximos sete días.
- Tres roles de usuario: normal, xestor e administrador.
- Inicio de sesión con correo e contrasinal ou cunha ligazón dun só uso por correo, e restablecemento do contrasinal por correo.
- Traducións dispoñibles en galego, español e inglés.

## Seguintes pasos

| Quero... | Le |
| --- | --- |
| Instalar LiberTeis no meu servidor | [Instalar LiberTeis](/gl/liberteis/installation/) |
| Actualizar unha instalación existente | [Actualizar LiberTeis](/gl/liberteis/update/) |
| Configurar o nome da app, os fins de semana ou o correo | [Configuración](/gl/liberteis/configuration/) |
| Saber que pode facer cada rol e como reservar un evento | [Uso](/gl/liberteis/usage/) |

## Autor

- [@AlexDeveloperUwU](https://www.github.com/AlexDeveloperUwU)
