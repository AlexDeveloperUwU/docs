---
title: Usage
description: How to sign in to LiberTeis, what each role can do and how to book events.
---

This page explains how people use LiberTeis once it is installed. Menu labels follow the language you pick; Galician is the default.

## Signing in

On the login page you choose a method:

- **Email and password.**
- **Email link.** LiberTeis emails you a single-use link that logs you in. The link expires after 15 minutes. An invalid or expired link shows an error page where you can ask for a new one.

If you forget your password, request a reset link from the login page. Both options need [email enabled](/liberteis/configuration/#email-settings).

Failed or repeated requests are limited per IP address: 10 logins and 5 password reset or email link requests every 15 minutes. A session lasts 7 days.

:::note[First administrator]
The first start creates an administrator account with the email `admin@lolcat.host`. Its password is the content of `data/secrets/adminaccount.key` on the server.
:::

## Roles

Each user has one role. A higher role includes everything the lower ones can do.

| Role | Can do |
| --- | --- |
| Normal user | Create and manage events and bookings, and edit their own profile. |
| Manager | Everything above, plus manage spaces and categories and see the user list. |
| Administrator | Everything above, plus create and deactivate users and change the [settings](/liberteis/configuration/). |

New users receive a generated password by email. You cannot change your own role.

## Spaces and categories

A space is a place where events happen, with a name, a location and optional notes. A category groups events and lists the spaces its events can use. Managers create both.

## Events

An event has a title, a description, a duration (30 minutes by default), a category and an optional cover image of up to 5 MB.

## Bookings

A booking places an event in a space at a date and time. The space must belong to the event's category, otherwise LiberTeis rejects the booking.

To repeat a booking, set a start date, an end date and the weekdays with a time for each. LiberTeis creates one booking per matching day and links them as a group. When you edit or toggle a booking you choose whether the change applies to **single** bookings or to the whole **group**.

A booking can be active or cancelled.

## The library screen

Open `/info/screen` on the screen device. The page needs no login. It shows the bookings of the next seven days, changes event every 10 seconds, shows the clock and reloads the data every 5 minutes.

## Next steps

- [Configuration](/liberteis/configuration/)
