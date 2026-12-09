---
title: Desenvolvemento
description: Executa, compila, revisa e despliega Clipperino, e as convencións a seguir ao contribuír.
---

Clipperino é software libre baixo a licenza AGPL v3. O código está en [github.com/AlexDeveloperUwU/clipperino](https://github.com/AlexDeveloperUwU/clipperino). A versión 1 (JavaScript sen framework) mantense na rama `v1`.

## Comandos

```bash
npm install
npm run dev       # servidor de desenvolvemento con Vue DevTools (só en desenvolvemento)
npm run build     # compilación de produción en dist/
npm run preview   # serve a compilación de produción
npm run lint      # ESLint
npm run format    # Prettier
```

Non hai proxecto de probas. Executa a app e proba o cambio.

:::note[Desenvolvemento fronte a produción]
A etiqueta `<meta>` de Content-Security-Policy inxéctase **só nas compilacións de produción**, porque as ferramentas de desenvolvemento necesitan workers blob e scripts en liña. Comproba os cambios relacionados coa rede con `npm run build` e `npm run preview`.
:::

## Despregamento

Compila unha vez e publica `dist/` en calquera aloxamento estático. En Cloudflare Pages usa o comando de compilación `npm run build` e o directorio de saída `dist`. A app usa unha `base` relativa (`./`).

## Versionado

A versión vive só en `package.json`. Vite inxéctaa como `__APP_VERSION__`, que len o pé e os ficheiros de proxecto.

```bash
npm version <patch|minor|major> --no-git-tag-version
```

Despois engade a entrada a `CHANGELOG.md` (formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), sen sección `[Unreleased]`). A revisión do precaché do service worker actualízase ao compilar, así que non hai que subir a caché a man.

## PWA

`vite-plugin-pwa` está configurado con `registerType: "prompt"`. Un service worker novo agarda (`ui.updateReady = true`) ata que o botón **Update available** do pé chama a `applyUpdate`. `onOfflineReady` mostra o aviso *Ready to work offline*. O manifesto define unha app independente con iconas SVG (normal e maskable). O glob de Workbox precachea `js`, `css`, `html`, `ico`, `png`, `svg`, `webmanifest` e `mp4`.

## Content-Security-Policy

As compilacións de produción antepoñen esta política:

```text
default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; media-src 'self' blob:;
connect-src 'self' https://generativelanguage.googleapis.com;
font-src 'self' data:; worker-src 'self'; manifest-src 'self';
base-uri 'self'; form-action 'self'
```

`media-src blob:` permite ao reprodutor usar a URL de obxecto do teu vídeo local. Engade un orixe a `connect-src` só para unha integración nova e deliberada.

## Convencións de código

- **Só inglés**: identificadores, cadeas, documentación. A excepción son os nomes de campos de datos `inicio`, `fin` e `transcripcion`, mantidos por compatibilidade de ficheiros.
- **JSDoc** (unha liña, que fai e por que) nas funcións exportadas e as accións dos stores. Sen comentarios `//` en liña nin comentarios de banner.
- **As combinacións de clases de Tailwind compartidas** van en `@layer components` en `style.css`.
- **Capas**: `components` → `composables` / `stores` / `services` → `lib`. `lib/` mantense puro (sen Vue, sen APIs do navegador, sen reloxo).
- **Os arrays dos stores substitúense, nunca se mutan.**
- **Ambas lapelas permanecen montadas** (a inactiva está `inert` e atenuada) para que o vídeo e o desprazamento sobrevivan.
- As claves do almacenamento local manteñen o prefixo `clipperino_*`. Ten en conta que `startPersistence()` debe executarse só tras resolver o aviso de inicio.

## Engadir un formato de exportación

1. Engade un construtor puro a `src/lib/exporters.js` (entrada: clips; saída: unha cadea).
2. Rexístrao no mapa `FORMATS` de `src/services/exportClips.js` cun nome de ficheiro, un tipo MIME e unha etiqueta.
3. Engade un botón xunto a **JSON** e **EDL** en `components/editor/ClipList.vue`.
4. Documéntao na [guía de exportación](/gl/clipperino/guide/export/) e en [Formatos de datos](/gl/clipperino/technical/data-formats/).

## Ficheiros de proxecto e o caderno de Colab

- O manexo de `.clpproj` descríbese en [Formatos de datos](/gl/clipperino/technical/data-formats/#ficheiros-de-proxecto-clpproj). Mantéñeo compatible cos ficheiros da versión 1.
- `utils/Clipperino_Transcript.ipynb` é o caderno de Google Colab que xera transcricións con Whisper large-v3.

## Créditos

Iconas de [Lucide](https://lucide.dev/), renderizado de Markdown con [marked](https://marked.js.org/) e a lóxica do EDL adaptada de [Marker Converter de Enbyss](https://www.enbyss.com/tools/marker-converter).
