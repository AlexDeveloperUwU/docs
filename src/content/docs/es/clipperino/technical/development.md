---
title: Desarrollo
description: Ejecuta, compila, revisa y despliega Clipperino, y las convenciones a seguir al contribuir.
---

Clipperino es software libre bajo la licencia AGPL v3. El código está en [github.com/AlexDeveloperUwU/clipperino](https://github.com/AlexDeveloperUwU/clipperino). La versión 1 (JavaScript sin framework) se mantiene en la rama `v1`.

## Comandos

```bash
npm install
npm run dev       # servidor de desarrollo con Vue DevTools (solo en desarrollo)
npm run build     # compilación de producción en dist/
npm run preview   # sirve la compilación de producción
npm run lint      # ESLint
npm run format    # Prettier
```

No hay proyecto de pruebas. Ejecuta la app y prueba el cambio.

:::note[Desarrollo frente a producción]
La etiqueta `<meta>` de Content-Security-Policy se inyecta **solo en las compilaciones de producción**, porque las herramientas de desarrollo necesitan workers blob y scripts en línea. Comprueba los cambios relacionados con la red con `npm run build` y `npm run preview`.
:::

## Despliegue

Compila una vez y publica `dist/` en cualquier alojamiento estático. En Cloudflare Pages usa el comando de compilación `npm run build` y el directorio de salida `dist`. La app usa una `base` relativa (`./`).

## Versionado

La versión vive solo en `package.json`. Vite la inyecta como `__APP_VERSION__`, que leen el pie y los archivos de proyecto.

```bash
npm version <patch|minor|major> --no-git-tag-version
```

Después añade la entrada a `CHANGELOG.md` (formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), sin sección `[Unreleased]`). La revisión del precaché del service worker se actualiza al compilar, así que no hay que subir la caché a mano.

## PWA

`vite-plugin-pwa` está configurado con `registerType: "prompt"`. Un service worker nuevo espera (`ui.updateReady = true`) hasta que el botón **Update available** del pie llama a `applyUpdate`. `onOfflineReady` muestra el aviso *Ready to work offline*. El manifiesto define una app independiente con iconos SVG (normal y maskable). El glob de Workbox precachea `js`, `css`, `html`, `ico`, `png`, `svg`, `webmanifest` y `mp4`.

## Content-Security-Policy

Las compilaciones de producción anteponen esta política:

```text
default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; media-src 'self' blob:;
connect-src 'self' https://generativelanguage.googleapis.com;
font-src 'self' data:; worker-src 'self'; manifest-src 'self';
base-uri 'self'; form-action 'self'
```

`media-src blob:` permite al reproductor usar la URL de objeto de tu vídeo local. Añade un origen a `connect-src` solo para una integración nueva y deliberada.

## Convenciones de código

- **Solo inglés**: identificadores, cadenas, documentación. La excepción son los nombres de campos de datos `inicio`, `fin` y `transcripcion`, que se mantienen por compatibilidad de archivos.
- **JSDoc** (una línea, qué hace y por qué) en las funciones exportadas y las acciones de los stores. Sin comentarios `//` en línea ni comentarios de banner.
- **Las combinaciones de clases de Tailwind compartidas** van en `@layer components` en `style.css`.
- **Capas**: `components` → `composables` / `stores` / `services` → `lib`. `lib/` se mantiene puro (sin Vue, sin APIs del navegador, sin reloj).
- **Los arrays de los stores se reemplazan, nunca se mutan.**
- **Ambas pestañas permanecen montadas** (la inactiva está `inert` y atenuada) para que el vídeo y el desplazamiento sobrevivan.
- Las claves del almacenamiento local mantienen el prefijo `clipperino_*`. Ten en cuenta que `startPersistence()` debe ejecutarse solo tras resolver el aviso de inicio.

## Añadir un formato de exportación

1. Añade un constructor puro a `src/lib/exporters.js` (entrada: clips; salida: una cadena).
2. Regístralo en el mapa `FORMATS` de `src/services/exportClips.js` con un nombre de archivo, un tipo MIME y una etiqueta.
3. Añade un botón junto a **JSON** y **EDL** en `components/editor/ClipList.vue`.
4. Documéntalo en la [guía de exportación](/es/clipperino/guide/export/) y en [Formatos de datos](/es/clipperino/technical/data-formats/).

## Archivos de proyecto y el cuaderno de Colab

- El manejo de `.clpproj` se describe en [Formatos de datos](/es/clipperino/technical/data-formats/#archivos-de-proyecto-clpproj). Mantenlo compatible con los archivos de la versión 1.
- `utils/Clipperino_Transcript.ipynb` es el cuaderno de Google Colab que genera transcripciones con Whisper large-v3.

## Créditos

Iconos de [Lucide](https://lucide.dev/), renderizado de Markdown con [marked](https://marked.js.org/) y la lógica del EDL adaptada de [Marker Converter de Enbyss](https://www.enbyss.com/tools/marker-converter).
