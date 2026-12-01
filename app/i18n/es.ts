import type { Contenido } from "./tipo";

/** Espanhol, o idioma base: o texto do quadro 90.1 do Figma. */
export const es: Contenido = {
  lang: "es",
  ogLocale: "es_CL",
  meta: {
    title: "José Luiz Rodrigues · Cofounder y Chief Architect de commente.me",
    description:
      "Arquitecto de ecommerce. Hace 16 años que construyo tiendas con VTEX en Brasil, Argentina y Chile, y hoy diseño la plataforma de commente.me.",
    imageAlt: "José Luiz Rodrigues · Cofounder y Chief Architect de commente.me",
    jobTitle: "Cofounder y Chief Architect",
    knowsAbout: ["Ecommerce", "VTEX", "Shopify", "Adobe Commerce", "Tiendanube", "Arquitectura de software"],
  },
  encabezado: {
    bajada: "Cofounder y Chief Architect de commente.me · Santiago de Chile",
    bio: null,
    avatarAlt: "Foto de José Luiz Rodrigues",
  },
  secciones: {
    perfil: "Perfil",
    experiencia: "Experiencia",
    proyectos: "Proyectos abiertos",
    herramientas: "Herramientas",
    idiomas: "Idiomas",
    descargar: "Descargar",
  },
  perfil:
    "Arquitecto de ecommerce. Hace 16 años que construyo tiendas con VTEX en Brasil, Argentina y Chile, y hoy diseño la plataforma de commente.me, que integra la tienda con sus canales, su ERP y sus ventas.",
  experiencia: [
    {
      empresa: "commente.me",
      periodo: "Hoy",
      cargo: "Cofounder y Chief Architect",
      puntos: [
        "Diseño y construyo integram.me y smlk.me.",
        "Arquitectura de tiendas en VTEX, Shopify, Adobe Commerce y Tiendanube.",
        "Publico, con licencia MIT, las herramientas que uso, en dev.commente.me.",
      ],
    },
    {
      empresa: "Arquitectura VTEX",
      periodo: "16 años",
      cargo: "Brasil, Argentina y Chile",
      puntos: [
        "VTEX IO, Store Framework, OMS, checkout e integraciones con ERP.",
        "Proyectos para empresas como Cencosud y Telefônica.",
      ],
    },
    {
      empresa: "inmmerce",
      periodo: "Antes",
      cargo: "Formación VTEX",
      puntos: ["Enseñé VTEX por años. El sitio queda como archivo de las clases."],
    },
  ],
  proyectos: "vtex-io-mcp, agentes para Claude Code, snippets para VS Code y Atacama Theme.",
  herramientas:
    "TypeScript, React, Node, GraphQL, VTEX IO, Shopify, Adobe Commerce, Tiendanube, Postgres y Railway.",
  idiomas: "Portugués, español e inglés.",
  descargar: "CV en PDF, en español, portugués e inglés.",
  pie: { parteDe: "Parte de", idioma: "Idioma" },
  error: { titulo: "Algo salió mal", volver: "Volver al inicio" },
};
