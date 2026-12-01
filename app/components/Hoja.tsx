import { cvPdf, persona } from "../data";
import type { Contenido } from "../i18n/tipo";

/** O monograma JL do 90.1: quadrado branco, letras Cielo e o ponto amarelo. */
function Monograma() {
  return (
    <svg className="monograma" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14.08" fill="#fff" />
      <path
        d="M26.1129 22.5909H30.6186V35.6648C30.6125 36.8897 30.3201 37.9607 29.7415 38.8778C29.1629 39.7888 28.3627 40.4967 27.3409 41.0014C26.3253 41.5062 25.1496 41.7585 23.8139 41.7585C22.6321 41.7585 21.558 41.5523 20.5916 41.1399C19.6314 40.7275 18.8651 40.0874 18.2926 39.2195C17.7263 38.3516 17.4463 37.2405 17.4524 35.8864H22.0043C22.0227 36.3726 22.1151 36.7881 22.2812 37.1328C22.4536 37.4714 22.6906 37.7268 22.9922 37.8991C23.2938 38.0715 23.6539 38.1577 24.0724 38.1577C24.5095 38.1577 24.8788 38.0653 25.1804 37.8807C25.482 37.6899 25.7098 37.4098 25.8636 37.0405C26.0237 36.6712 26.1068 36.2126 26.1129 35.6648V22.5909ZM33.4877 41.5V22.5909H38.0581V37.7884H45.9245V41.5H33.4877Z"
        fill="#005278"
      />
      <rect x="48.64" y="44.8" width="7.04" height="7.04" rx="1.6" fill="#FFBD38" />
    </svg>
  );
}

export function Encabezado({ t }: { t: Contenido }) {
  return (
    <header className="encabezado">
      <Monograma />
      <div className="encabezado-texto">
        <h1>{persona.nombre}</h1>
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
  const pdf = cvPdf[t.lang as "es" | "pt" | "en"];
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
