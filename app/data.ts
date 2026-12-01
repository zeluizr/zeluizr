/** O que não muda com o idioma: nome, links e o pé comum aos sites pessoais. */

export const persona = {
  nombre: "José Luiz Rodrigues",
  iniciales: "JL",
  correo: "zeluizr@commente.me",
  github: "https://github.com/zeluizr",
  githubEtiqueta: "github.com/zeluizr",
  /** URL do perfil no LinkedIn. Enquanto for null, o link não aparece. */
  linkedin: "https://www.linkedin.com/in/zeluizr/" as string | null,
};

/**
 * CV em PDF por idioma (arquivos em public/cv/). A seção «Descargar» só aparece quando
 * houver o arquivo do idioma da página.
 */
export const cvPdf: Partial<Record<"es" | "pt" | "en", string>> = {};

/** O pé comum aos sites pessoais (página 90 do Figma). */
export const ecosistema = [
  { nombre: "commente.me", href: "https://www.commente.me" },
  { nombre: "integram.me", href: "https://www.integram.me" },
  { nombre: "smlk.me", href: "https://www.smlk.me" },
];
