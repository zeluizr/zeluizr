import { redirect } from "react-router";
import type { Route } from "./+types/home";
import { Cuerpo, Encabezado } from "../components/Hoja";
import { Pie } from "../components/Pie";
import { persona } from "../data";
import { IDIOMAS, codigoDeRuta, contenido, redireccionInicial } from "../i18n";

const SITE = "https://zeluizr.com";
/** Quadro 90.5 do Figma (Open Graph), exportado em JPEG para caber no limite do WhatsApp. */
const OG_IMAGE = `${SITE}/og-zeluizr.jpg`;
const urlDe = (ruta: string) => (ruta === "/" ? SITE : `${SITE}${ruta}`);

/**
 * A mesma página em /, /pt e /en. Só a raiz (es) redireciona, e só para pessoas (robôs nunca):
 * pelo cookie da escolha, pelo idioma do navegador ou pelo país (padrão da marca).
 */
export function loader({ request }: Route.LoaderArgs) {
  const codigo = codigoDeRuta(new URL(request.url).pathname);
  if (codigo === "es") {
    const destino = redireccionInicial(request);
    if (destino) {
      throw redirect(destino, {
        status: 302,
        headers: { Vary: "Accept-Language, Cookie", "Cache-Control": "private, no-store" },
      });
    }
  }
  return { codigo };
}

export function headers() {
  return { Vary: "Accept-Language, Cookie" };
}

export function meta({ data }: Route.MetaArgs) {
  const t = contenido(data?.codigo ?? "es");
  const url = urlDe(IDIOMAS.find((i) => i.codigo === (data?.codigo ?? "es"))!.ruta);
  return [
    { title: t.meta.title },
    { name: "description", content: t.meta.description },
    { name: "author", content: persona.nombre },
    { name: "robots", content: "index, follow" },
    { tagName: "link", rel: "canonical", href: url },
    ...IDIOMAS.map((i) => ({ tagName: "link", rel: "alternate", hrefLang: contenido(i.codigo).lang, href: urlDe(i.ruta) })),
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: SITE },
    { property: "og:type", content: "profile" },
    { property: "og:site_name", content: persona.nombre },
    { property: "og:title", content: t.meta.title },
    { property: "og:description", content: t.meta.description },
    { property: "og:url", content: url },
    { property: "og:locale", content: t.ogLocale },
    ...IDIOMAS.filter((i) => i.codigo !== (data?.codigo ?? "es")).map((i) => ({
      property: "og:locale:alternate",
      content: contenido(i.codigo).ogLocale,
    })),
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:secure_url", content: OG_IMAGE },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: t.meta.imageAlt },
    { property: "profile:first_name", content: "José Luiz" },
    { property: "profile:last_name", content: "Rodrigues" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: t.meta.title },
    { name: "twitter:description", content: t.meta.description },
    { name: "twitter:image", content: OG_IMAGE },
    { name: "twitter:image:alt", content: t.meta.imageAlt },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: persona.nombre,
        jobTitle: t.meta.jobTitle,
        url,
        image: OG_IMAGE,
        description: t.meta.description,
        sameAs: [persona.github, persona.linkedin, "https://www.commente.me"].filter(Boolean),
        address: { "@type": "PostalAddress", addressLocality: "Santiago", addressCountry: "CL" },
        worksFor: { "@type": "Organization", name: "commente.me", url: "https://www.commente.me" },
        knowsLanguage: ["pt", "es", "en"],
        knowsAbout: t.meta.knowsAbout,
      },
    },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const t = contenido(loaderData.codigo);
  return (
    <div className="hoja">
      <main className="contenido">
        <Encabezado t={t} />
        <Cuerpo t={t} />
      </main>
      <Pie t={t} />
    </div>
  );
}
