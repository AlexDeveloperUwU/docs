---
title: LiberTeis
description: A small web app for managing the events of the IES de Teis library.
---

## What is LiberTeis?

LiberTeis is a small web app for managing the events of the IES de Teis library, although it can be used in other settings.

It started with an idea from one of my teachers, Marta Rey, who mentioned at the dinner on the last day of the first term that they wanted a simple application that would let teachers upload the details of an event or activity along with a thumbnail and show it on the screens installed in the library. That gave me the chance to work out how it could be done.

Afterwards I prepared a few concept images: the internal database structure, the website routes and the different user views. Once I had enough motivation, I started building the application on my own with the technologies I work with.

The result is the application you can find, download and run [in this repository](https://github.com/AlexDeveloperUwU/liberteis), and which is deployed on a server for use at the school.

## Key features

- Events with a description, duration, category and cover image.
- Bookings that place an event in a space on a date, either once or repeated on chosen weekdays.
- Spaces and categories, where each category defines the spaces its events can use.
- A calendar and a table view for bookings, with tables for events, spaces, categories and users.
- A public screen page (`/info/screen`) for the library screens that shows the next seven days of bookings.
- Three user roles: normal, manager and administrator.
- Login with email and password or with a single-use email link, plus password reset by email.
- Translations available in Galician, Spanish and English.

## Where to go next

| I want to... | Read |
| --- | --- |
| Install LiberTeis on my server | [Installing LiberTeis](/liberteis/installation/) |
| Update an existing installation | [Updating LiberTeis](/liberteis/update/) |
| Configure the app name, weekends or email | [Configuration](/liberteis/configuration/) |
| Learn what each role can do and how to book an event | [Usage](/liberteis/usage/) |

## Author

- [@AlexDeveloperUwU](https://www.github.com/AlexDeveloperUwU)
