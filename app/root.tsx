import { Links, Meta, Outlet, isRouteErrorResponse, useLocation } from "react-router";
import type { LinksFunction } from "react-router";

// O CSS vai inline no <head>: tira uma ida e volta antes da primeira pintura.
import css from "./app.css?inline";
import { codigoDeRuta, contenido } from "./i18n";

export const links: LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
];

/**
 * Página estática: nada nela precisa de JavaScript (o seletor de idioma é um <details>
 * nativo). O documento sai sem <Scripts />: zero JS no navegador.
 */
export function Layout({ children }: { children: React.ReactNode }) {
  // O código BCP 47 do idioma da rota: es, pt-BR ou en.
  const lang = contenido(codigoDeRuta(useLocation().pathname)).lang;
  return (
    <html lang={lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#050709" />
        <Meta />
        <Links />
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: { error: unknown }) {
  const codigo = codigoDeRuta(useLocation().pathname);
  const t = contenido(codigo);
  const title = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : t.error.titulo;
  return (
    <main className="hoja error">
      <h1>{title}</h1>
      <a href={codigo === "es" ? "/" : `/${codigo}`}>{t.error.volver}</a>
    </main>
  );
}
