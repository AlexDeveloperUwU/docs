import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import starlightImageZoom from "starlight-image-zoom";
import starlightLlmsTxt from "starlight-llms-txt";
import starlightScrollToTop from "starlight-scroll-to-top";

const logo =
  "https://raw.githubusercontent.com/AlexDeveloperUwU/alexdev-files/refs/heads/main/images/Logo%20wo%20bg.png";

const renamed = {
  proyectos: "projects",
  "liberteis/instalacion": "liberteis/installation",
  "liberteis/actualizacion": "liberteis/update",
  "logging/instalacion": "logging/installation",
  "logging/configuracion": "logging/configuration",
  "logging/uso": "logging/usage",
};

const redirects = Object.fromEntries(
  ["", "/es", "/gl"].flatMap((prefix) =>
    Object.entries(renamed).map(([from, to]) => [`${prefix}/${from}`, `${prefix}/${to}`]),
  ),
);

export default defineConfig({
  site: "https://docs.alexdevuwu.com",
  redirects,
  integrations: [
    starlight({
      title: {
        en: "DocHub",
        es: "DocHub",
        gl: "DocHub",
      },
      description: "The official documentation for AlexDeveloperUwU's projects",
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        es: { label: "Español", lang: "es" },
        gl: { label: "Galego", lang: "gl" },
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/AlexDeveloperUwU",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/AlexDeveloperUwU/docs/edit/main/",
      },
      lastUpdated: true,
      plugins: [
        starlightLinksValidator(),
        starlightImageZoom(),
        starlightLlmsTxt({
          projectName: "DocHub",
          description: "Documentation for AlexDeveloperUwU's projects: Clipperino, LiberTeis and Logging.",
        }),
        starlightScrollToTop(),
      ],
      customCss: ["./src/styles/custom.css"],
      components: {
        PageTitle: "./src/components/PageTitle.astro",
      },
      head: [
        { tag: "link", attrs: { rel: "icon", href: logo } },
        { tag: "meta", attrs: { name: "theme-color", content: "#1ba1c2" } },
        { tag: "meta", attrs: { property: "og:image", content: logo } },
      ],
      sidebar: [
        {
          label: "Clipperino",
          items: [
            {
              slug: "clipperino",
              label: "Overview",
              translations: { es: "Inicio", gl: "Inicio" },
            },
            {
              label: "User guide",
              translations: { es: "Guía de usuario", gl: "Guía de usuario" },
              collapsed: true,
              items: [
                {
                  slug: "clipperino/guide/getting-started",
                  label: "Getting started",
                  translations: { es: "Primeros pasos", gl: "Primeiros pasos" },
                },
                {
                  slug: "clipperino/guide/csv-format",
                  label: "CSV format",
                  translations: { es: "Formato CSV", gl: "Formato CSV" },
                },
                {
                  slug: "clipperino/guide/editor",
                  label: "Editor",
                  translations: { es: "Editor", gl: "Editor" },
                },
                {
                  slug: "clipperino/guide/ai",
                  label: "AI suggestions",
                  translations: { es: "Sugerencias con IA", gl: "Suxestións con IA" },
                },
                {
                  slug: "clipperino/guide/preview",
                  label: "Preview",
                  translations: { es: "Vista previa", gl: "Vista previa" },
                },
                {
                  slug: "clipperino/guide/audio",
                  label: "Audio",
                  translations: { es: "Audio", gl: "Audio" },
                },
                {
                  slug: "clipperino/guide/export",
                  label: "Export and projects",
                  translations: { es: "Exportar y proyectos", gl: "Exportar e proxectos" },
                },
                {
                  slug: "clipperino/guide/troubleshooting",
                  label: "Troubleshooting",
                  translations: { es: "Solución de problemas", gl: "Solución de problemas" },
                },
              ],
            },
            {
              label: "Technical reference",
              translations: { es: "Referencia técnica", gl: "Referencia técnica" },
              collapsed: true,
              items: [
                {
                  slug: "clipperino/technical/architecture",
                  label: "Architecture",
                  translations: { es: "Arquitectura", gl: "Arquitectura" },
                },
                {
                  slug: "clipperino/technical/data-formats",
                  label: "Data formats",
                  translations: { es: "Formatos de datos", gl: "Formatos de datos" },
                },
                {
                  slug: "clipperino/technical/storage",
                  label: "Storage",
                  translations: { es: "Almacenamiento", gl: "Almacenamento" },
                },
                {
                  slug: "clipperino/technical/ai-internals",
                  label: "AI internals",
                  translations: { es: "Funcionamiento de la IA", gl: "Funcionamento da IA" },
                },
                {
                  slug: "clipperino/technical/development",
                  label: "Development",
                  translations: { es: "Desarrollo", gl: "Desenvolvemento" },
                },
              ],
            },
          ],
        },
        {
          label: "LiberTeis",
          items: [
            {
              slug: "liberteis",
              label: "Overview",
              translations: { es: "Inicio", gl: "Inicio" },
            },
            {
              slug: "liberteis/installation",
              label: "Installation",
              translations: { es: "Instalación", gl: "Instalación" },
            },
            {
              slug: "liberteis/update",
              label: "Update",
              translations: { es: "Actualización", gl: "Actualización" },
            },
            {
              slug: "liberteis/configuration",
              label: "Configuration",
              translations: { es: "Configuración", gl: "Configuración" },
            },
            {
              slug: "liberteis/usage",
              label: "Usage",
              translations: { es: "Uso", gl: "Uso" },
            },
          ],
        },
        {
          label: "Logging",
          items: [
            {
              slug: "logging",
              label: "Overview",
              translations: { es: "Inicio", gl: "Inicio" },
            },
            {
              slug: "logging/installation",
              label: "Installation",
              translations: { es: "Instalación", gl: "Instalación" },
            },
            {
              slug: "logging/configuration",
              label: "Configuration",
              translations: { es: "Configuración", gl: "Configuración" },
            },
            {
              slug: "logging/usage",
              label: "Usage",
              translations: { es: "Uso", gl: "Uso" },
            },
          ],
        },
      ],
    }),
  ],
});
