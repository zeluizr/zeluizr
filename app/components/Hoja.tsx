import { cvPdf, persona } from "../data";
import type { Contenido } from "../i18n/tipo";

export function Encabezado({ t }: { t: Contenido }) {
  return (
    <header className="encabezado">
      <img
        className="avatar"
        src={persona.avatar.src}
        srcSet={persona.avatar.srcSet}
        width={64}
        height={64}
        alt={t.encabezado.avatarAlt}
        fetchPriority="high"
      />
      <div className="encabezado-texto">
        <h1>{persona.nombre}</h1>
        <p className="bio">{t.encabezado.bio ?? persona.bio}</p>
        <p className="bajada">{t.encabezado.bajada}</p>
      </div>
      <ul className="enlaces">
        <li>
          {/* O Cloudflare embaralha e-mails no HTML; email_off deixa este como está. */}
          <span dangerouslySetInnerHTML={{ __html: `<!--email_off--><a href="mailto:${persona.correo}">${persona.correo}</a><!--/email_off-->` }} />
        </li>
        <li>
          <a href={persona.github}>{persona.githubEtiqueta}</a>
        </li>
        <li>
          <a href={persona.sitio}>{persona.sitioEtiqueta}</a>
        </li>
        {persona.linkedin ? (
          <li>
            <a href={persona.linkedin}>LinkedIn</a>
          </li>
        ) : null}
      </ul>
    </header>
  );
}

function Seccion({ id, titulo, children }: { id: string; titulo: string; children: React.ReactNode }) {
  return (
    <section className="seccion" aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`}>{titulo}</h2>
      <div className="seccion-contenido">{children}</div>
    </section>
  );
}

export function Cuerpo({ t }: { t: Contenido }) {
  const pdf = cvPdf[t.lang === "pt-BR" ? "pt" : (t.lang as "es" | "en")];
  return (
    <>
      <Seccion id="perfil" titulo={t.secciones.perfil}>
        <p className="perfil">{t.perfil}</p>
      </Seccion>
      <Seccion id="experiencia" titulo={t.secciones.experiencia}>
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
      <Seccion id="proyectos" titulo={t.secciones.proyectos}>
        <p>{t.proyectos}</p>
      </Seccion>
      <Seccion id="herramientas" titulo={t.secciones.herramientas}>
        <p>{t.herramientas}</p>
      </Seccion>
      <Seccion id="idiomas" titulo={t.secciones.idiomas}>
        <p>{t.idiomas}</p>
      </Seccion>
      {pdf ? (
        <Seccion id="descargar" titulo={t.secciones.descargar}>
          <p>
            <a href={pdf}>{t.descargar}</a>
          </p>
        </Seccion>
      ) : null}
    </>
  );
}
