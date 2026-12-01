import type { Contenido } from "./tipo";

/** English, translated from Spanish. */
export const en: Contenido = {
  lang: "en",
  ogLocale: "en_US",
  meta: {
    title: "José Luiz Rodrigues · Co-founder and Chief Architect at commente.me",
    description:
      "E-commerce architect. For 16 years I have built stores on VTEX in Brazil, Argentina and Chile, and today I design the commente.me platform.",
    imageAlt: "José Luiz Rodrigues · Co-founder and Chief Architect at commente.me",
    jobTitle: "Co-founder and Chief Architect",
    knowsAbout: ["E-commerce", "VTEX", "Shopify", "Adobe Commerce", "Tiendanube", "Software architecture"],
  },
  encabezado: {
    bajada: "Co-founder and Chief Architect at commente.me · Santiago, Chile",
    bio: "Programmer by profession. Systems builder by nature.",
    avatarAlt: "Photo of José Luiz Rodrigues",
  },
  secciones: {
    perfil: "Profile",
    experiencia: "Experience",
    proyectos: "Open source",
    herramientas: "Tools",
    idiomas: "Languages",
    descargar: "Download",
  },
  perfil:
    "E-commerce architect. For 16 years I have built stores on VTEX in Brazil, Argentina and Chile, and today I design the commente.me platform, which connects a store to its channels, its ERP and its sales.",
  experiencia: [
    {
      empresa: "commente.me",
      periodo: "Today",
      cargo: "Co-founder and Chief Architect",
      puntos: [
        "I design and build integram.me and smlk.me.",
        "Store architecture on VTEX, Shopify, Adobe Commerce and Tiendanube.",
        "I publish the tools I use, under the MIT license, at dev.commente.me.",
      ],
    },
    {
      empresa: "VTEX architecture",
      periodo: "16 years",
      cargo: "Brazil, Argentina and Chile",
      puntos: [
        "VTEX IO, Store Framework, OMS, checkout and ERP integrations.",
        "Projects for companies such as Cencosud and Telefônica.",
      ],
    },
    {
      empresa: "inmmerce",
      periodo: "Before",
      cargo: "VTEX training",
      puntos: ["I taught VTEX for years. The site stays up as an archive of the classes."],
    },
  ],
  proyectos: "vtex-io-mcp, agents for Claude Code, snippets for VS Code and Atacama Theme.",
  herramientas:
    "TypeScript, React, Node, GraphQL, VTEX IO, Shopify, Adobe Commerce, Tiendanube, Postgres and Railway.",
  idiomas: "Portuguese, Spanish and English.",
  descargar: "CV as a PDF, in Spanish, Portuguese and English.",
  pie: { parteDe: "Part of", idioma: "Language" },
  error: { titulo: "Something went wrong", volver: "Back to home" },
};
