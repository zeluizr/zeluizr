import { Fragment } from "react";
import { Icon } from "@zeluizr/icons/react";
import { ecosistema } from "../data";
import { IDIOMAS, contenido } from "../i18n";
import type { Contenido } from "../i18n/tipo";

/** Pé comum aos sites pessoais (página 90): «Parte de» as três marcas e o seletor de idioma. */
export function Pie({ t }: { t: Contenido }) {
  const actual = IDIOMAS.find((i) => contenido(i.codigo).lang === t.lang)!.codigo;
  const nombreActual = IDIOMAS.find((i) => i.codigo === actual)!.nombre;
  return (
    <footer className="pie">
      <p className="ecosistema">
        {t.pie.parteDe}{" "}
        {ecosistema.map((marca, i) => (
          <Fragment key={marca.nombre}>
            {i > 0 ? <span aria-hidden="true"> · </span> : null}
            <a href={marca.href}>{marca.nombre}</a>
          </Fragment>
        ))}
      </p>
      <details className="selector-idioma">
        <summary>
          <Icon name="globo" size={16} title={t.pie.idioma} />
          <span>{nombreActual}</span>
          <Icon name="chevron-abajo" size={16} motion={false} className="selector-chevron" />
        </summary>
        <ul>
          {IDIOMAS.map((idioma) => (
            <li key={idioma.codigo}>
              <a
                href={`/idioma/${idioma.codigo}`}
                hrefLang={contenido(idioma.codigo).lang}
                lang={contenido(idioma.codigo).lang}
                aria-current={idioma.codigo === actual ? "true" : undefined}
              >
                {idioma.nombre}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </footer>
  );
}
