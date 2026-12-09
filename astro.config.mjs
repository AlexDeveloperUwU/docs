import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

const logo =
  "https://raw.githubusercontent.com/AlexDeveloperUwU/alexdev-files/refs/heads/main/images/Logo%20wo%20bg.png";

export default defineConfig({
  site: "https://docs.alexdevuwu.com",
  integrations: [
    starlight({
      title: {
        en: "Documentation",
        es: "Documentación",
        gl: "Documentación",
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
      customCss: ["./src/styles/custom.css"],
      components: {
        Footer: "./src/components/Footer.astro",
        PageTitle: "./src/components/PageTitle.astro",
      },
      head: [
        { tag: "link", attrs: { rel: "icon", href: logo } },
        { tag: "meta", attrs: { name: "theme-color", content: "#1ba1c2" } },
        { tag: "meta", attrs: { property: "og:image", content: logo } },
      ],
      sidebar: [
        {
          label: "LiberTeis",
          items: [
            {
              slug: "liberteis",
              label: "Overview",
              translations: { es: "Inicio", gl: "Inicio" },
            },
            {
              slug: "liberteis/instalacion",
              label: "Installation",
              translations: { es: "Instalación", gl: "Instalación" },
            },
            {
              slug: "liberteis/actualizacion",
              label: "Update",
              translations: { es: "Actualización", gl: "Actualización" },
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
              slug: "logging/instalacion",
              label: "Installation",
              translations: { es: "Instalación", gl: "Instalación" },
            },
            {
              slug: "logging/configuracion",
              label: "Configuration",
              translations: { es: "Configuración", gl: "Configuración" },
            },
            {
              slug: "logging/uso",
              label: "Usage",
              translations: { es: "Uso", gl: "Uso" },
            },
          ],
        },
      ],
    }),
  ],
});
