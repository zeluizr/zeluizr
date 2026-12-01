import type { Contenido } from "./tipo";

/** Português do Brasil, traduzido do espanhol. */
export const pt: Contenido = {
  lang: "pt-BR",
  ogLocale: "pt_BR",
  meta: {
    title: "José Luiz Rodrigues · Cofounder e Chief Architect da commente.me",
    description:
      "Arquiteto de e-commerce. Há 16 anos construo lojas com VTEX no Brasil, na Argentina e no Chile, e hoje desenho a plataforma da commente.me.",
    imageAlt: "José Luiz Rodrigues · Cofounder e Chief Architect da commente.me",
    jobTitle: "Cofounder e Chief Architect",
    knowsAbout: ["E-commerce", "VTEX", "Shopify", "Adobe Commerce", "Nuvemshop", "Arquitetura de software"],
  },
  encabezado: {
    bajada: "Cofounder e Chief Architect da commente.me · Santiago do Chile",
    bio: "Programador por profissão. Construtor de sistemas por natureza.",
    avatarAlt: "Foto de José Luiz Rodrigues",
  },
  secciones: {
    perfil: "Perfil",
    experiencia: "Experiência",
    proyectos: "Projetos abertos",
    herramientas: "Ferramentas",
    idiomas: "Idiomas",
    descargar: "Baixar",
  },
  perfil:
    "Arquiteto de e-commerce. Há 16 anos construo lojas com VTEX no Brasil, na Argentina e no Chile, e hoje desenho a plataforma da commente.me, que integra a loja aos seus canais, ao seu ERP e às suas vendas.",
  experiencia: [
    {
      empresa: "commente.me",
      periodo: "Hoje",
      cargo: "Cofounder e Chief Architect",
      puntos: [
        "Desenho e construo o integram.me e o smlk.me.",
        "Arquitetura de lojas em VTEX, Shopify, Adobe Commerce e Nuvemshop.",
        "Publico, com licença MIT, as ferramentas que uso, em dev.commente.me.",
      ],
    },
    {
      empresa: "Arquitetura VTEX",
      periodo: "16 anos",
      cargo: "Brasil, Argentina e Chile",
      puntos: [
        "VTEX IO, Store Framework, OMS, checkout e integrações com ERP.",
        "Projetos para empresas como Cencosud e Telefônica.",
      ],
    },
    {
      empresa: "inmmerce",
      periodo: "Antes",
      cargo: "Formação VTEX",
      puntos: ["Ensinei VTEX por anos. O site fica como arquivo das aulas."],
    },
  ],
  proyectos: "vtex-io-mcp, agentes para o Claude Code, snippets para o VS Code e o Atacama Theme.",
  herramientas:
    "TypeScript, React, Node, GraphQL, VTEX IO, Shopify, Adobe Commerce, Nuvemshop, Postgres e Railway.",
  idiomas: "Português, espanhol e inglês.",
  descargar: "CV em PDF, em espanhol, português e inglês.",
  pie: { parteDe: "Parte de", idioma: "Idioma" },
  error: { titulo: "Algo deu errado", volver: "Voltar ao início" },
};
