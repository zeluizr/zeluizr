/** O que não muda com o idioma: nome, links e o pé comum aos sites pessoais. */
import github from "./github.json";
import avatar128 from "../assets/avatar-128.jpg";
import avatar256 from "../assets/avatar-256.jpg";

/**
 * Os dados públicos do perfil do GitHub (app/data/github.json, atualizado com `pnpm github`).
 * O nome leva o acento que o perfil do GitHub não tem.
 */
export const persona = {
  nombre: "José Luiz Rodrigues",
  correo: "zeluizr@commente.me",
  github: github.perfil,
  githubEtiqueta: github.perfil.replace(/^https?:\/\//, ""),
  sitio: github.sitio,
  sitioEtiqueta: github.sitio.replace(/^https?:\/\//, ""),
  empresa: github.empresa,
  ubicacion: github.ubicacion,
  /** A bio do GitHub, em espanhol; pt e en têm a tradução no arquivo do idioma. */
  bio: github.bio,
  avatar: { src: avatar128, srcSet: `${avatar128} 1x, ${avatar256} 2x` },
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
