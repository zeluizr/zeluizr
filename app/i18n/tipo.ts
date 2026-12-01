/** O formato de um arquivo de idioma. es é a base; pt e en seguem a mesma forma. */

export type Cargo = {
  empresa: string;
  periodo: string;
  cargo: string;
  puntos: string[];
};

export type Contenido = {
  /** Código BCP 47 do <html lang> e do hreflang. */
  lang: string;
  ogLocale: string;
  meta: { title: string; description: string; imageAlt: string; jobTitle: string; knowsAbout: string[] };
  encabezado: { bajada: string };
  secciones: {
    perfil: string;
    experiencia: string;
    proyectos: string;
    herramientas: string;
    idiomas: string;
    descargar: string;
  };
  perfil: string;
  experiencia: Cargo[];
  proyectos: string;
  herramientas: string;
  idiomas: string;
  descargar: string;
  pie: { parteDe: string; idioma: string };
  error: { titulo: string; volver: string };
};
