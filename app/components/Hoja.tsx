import { Icon } from "@zeluizr/icons/react";
import type { IconName } from "@zeluizr/icons";
import { cvPdf, persona } from "../data";
import type { Contenido } from "../i18n/tipo";

export function Encabezado({ t }: { t: Contenido }) {
  return (
    <header className="encabezado">
      <div className="identidad">
        <img
          className="avatar"
          src={persona.avatar.src}
          srcSet={persona.avatar.srcSet}
          width={96}
          height={96}
          alt={t.encabezado.avatarAlt}
          fetchPriority="high"
        />
        <div className="encabezado-texto">
          <h1>{persona.nombre}</h1>
          <p className="bio">{t.encabezado.bio ?? persona.bio}</p>
          <p className="bajada">{t.encabezado.bajada}</p>
        </div>
      </div>
      <ul className="enlaces">
        <li data-icono-hover>
          <Icon name="email-marketing" size={16} />
          {/* O Cloudflare embaralha e-mails no HTML; email_off deixa este como está. */}
          <span dangerouslySetInnerHTML={{ __html: `<!--email_off--><a href="mailto:${persona.correo}">${persona.correo}</a><!--/email_off-->` }} />
        </li>
        <li>
          <a href={persona.github}>
            <Icon name="codigo" size={16} />
            {persona.githubEtiqueta}
          </a>
        </li>
        <li>
          <a href={persona.sitio}>
            <Icon name="enlace" size={16} />
            {persona.sitioEtiqueta}
          </a>
        </li>
        {persona.linkedin ? (
          <li>
            <a href={persona.linkedin}>
              <Icon name="usuario" size={16} />
              LinkedIn
            </a>
          </li>
        ) : null}
      </ul>
    </header>
  );
}

function Seccion({
  id,
  titulo,
  icono,
  children,
}: {
  id: string;
  titulo: string;
  icono: IconName;
  children: React.ReactNode;
}) {
  // O ícone do rótulo se move ao passar o mouse por qualquer parte da seção.
  return (
    <section className="seccion" aria-labelledby={`${id}-titulo`} data-icono-hover>
      <h2 id={`${id}-titulo`}>
        <Icon name={icono} size={16} />
        {titulo}
      </h2>
      <div className="seccion-contenido">{children}</div>
    </section>
  );
}

export function Cuerpo({ t }: { t: Contenido }) {
  const pdf = cvPdf[t.lang === "pt-BR" ? "pt" : (t.lang as "es" | "en")];
  return (
    <>
      <Seccion id="perfil" titulo={t.secciones.perfil} icono="usuario">
        <p className="perfil">{t.perfil}</p>
      </Seccion>
      <Seccion id="experiencia" titulo={t.secciones.experiencia} icono="empresas">
        <ol className="cargos">
          {t.experiencia.map((c) => (
            <li key={c.empresa} className="cargo">
              <div className="cargo-titulo">
                <h3>{c.empresa}</h3>
                <span className="periodo">{c.periodo}</span>
              </div>
              <p className="rol">{c.cargo}</p>
              <ul className="puntos">
                {c.puntos.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Seccion>
      <Seccion id="proyectos" titulo={t.secciones.proyectos} icono="codigo">
        <ul className="proyectos-iconos" aria-hidden="true">
          {(["servidores-mcp", "plugins-claude-code", "snippets-vtex-io", "atacama-theme"] as const).map((n) => (
            <li key={n} data-icono-hover>
              <Icon name={n} size={24} />
            </li>
          ))}
        </ul>
        <p>{t.proyectos}</p>
      </Seccion>
      <Seccion id="herramientas" titulo={t.secciones.herramientas} icono="ajustes">
        <p>{t.herramientas}</p>
      </Seccion>
      <Seccion id="idiomas" titulo={t.secciones.idiomas} icono="globo">
        <p>{t.idiomas}</p>
      </Seccion>
      {pdf ? (
        <Seccion id="descargar" titulo={t.secciones.descargar} icono="descargar">
          <p>
            <a href={pdf}>{t.descargar}</a>
          </p>
        </Seccion>
      ) : null}
    </>
  );
}
