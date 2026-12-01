import { isbot } from "isbot";
import { es } from "./es";
import { pt } from "./pt";
import { en } from "./en";
import type { Contenido } from "./tipo";

/**
 * Idiomas dos sites (padrão da marca, 25-11-2026): es é a base e fica sem prefixo; pt em /pt e
 * en em /en, com hreflang entre as versões. Primeira visita: idioma do navegador; se não bater,
 * o país (Brasil e Portugal em pt, hispânicos em es, o resto em en). A escolha no seletor do pé
 * fica num cookie e passa a valer sobre a detecção.
 */
export type Codigo = "es" | "pt" | "en";

export const IDIOMAS: { codigo: Codigo; nombre: string; ruta: string }[] = [
  { codigo: "es", nombre: "Español", ruta: "/" },
  { codigo: "pt", nombre: "Português", ruta: "/pt" },
  { codigo: "en", nombre: "English", ruta: "/en" },
];

const CONTENIDO: Record<Codigo, Contenido> = { es, pt, en };

export const COOKIE = "idioma";

export function contenido(codigo: Codigo): Contenido {
  return CONTENIDO[codigo];
}

export function esCodigo(valor: string | null | undefined): valor is Codigo {
  return valor === "es" || valor === "pt" || valor === "en";
}

export function rutaDe(codigo: Codigo): string {
  return IDIOMAS.find((i) => i.codigo === codigo)!.ruta;
}

/** O idioma pelo caminho da URL: /pt e /en; o resto é es. */
export function codigoDeRuta(pathname: string): Codigo {
  const primero = pathname.split("/")[1];
  return primero === "pt" || primero === "en" ? primero : "es";
}

const HISPANOS = new Set([
  "ES", "MX", "AR", "CL", "CO", "PE", "VE", "EC", "GT", "CU", "BO", "DO",
  "HN", "PY", "SV", "NI", "CR", "PA", "UY", "PR", "GQ",
]);
const LUSOS = new Set(["BR", "PT"]);

function leerCookie(request: Request): Codigo | null {
  const header = request.headers.get("Cookie") ?? "";
  const match = header.match(/(?:^|;\s*)idioma=(es|pt|en)(?:;|$)/);
  return match ? (match[1] as Codigo) : null;
}

/** O primeiro de es, pt ou en na ordem de preferência do Accept-Language. */
function idiomaDelNavegador(request: Request): Codigo | null {
  const header = request.headers.get("Accept-Language");
  if (!header) return null;
  const preferidos = header
    .split(",")
    .map((parte) => {
      const [tag, ...params] = parte.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { base: tag.trim().slice(0, 2).toLowerCase(), q: q ? Number(q.split("=")[1]) : 1 };
    })
    .filter((p) => p.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { base } of preferidos) if (esCodigo(base)) return base;
  return null;
}

function idiomaDelPais(request: Request): Codigo | null {
  const pais = request.headers.get("CF-IPCountry")?.toUpperCase();
  if (!pais || pais === "XX" || pais === "T1") return null;
  if (LUSOS.has(pais)) return "pt";
  if (HISPANOS.has(pais)) return "es";
  return "en";
}

/**
 * Para onde mandar quem abre a raiz (es). null = fica. Robôs (buscadores, Lighthouse, prévias de
 * link) nunca são redirecionados: cada versão tem a sua URL e o hreflang aponta as outras.
 */
export function redireccionInicial(request: Request): string | null {
  const ua = request.headers.get("User-Agent") ?? "";
  // Ferramentas de medição que o isbot não reconhece (o GTmetrix chega como Chrome comum).
  if (isbot(ua) || /gtmetrix|pingdom|pagespeed|webpagetest|lighthouse/i.test(ua)) return null;
  const elegido = leerCookie(request);
  const destino = elegido ?? idiomaDelNavegador(request) ?? idiomaDelPais(request) ?? "es";
  return destino === "es" ? null : rutaDe(destino);
}

/** Cookie da escolha do seletor: um ano, o site inteiro. */
export function cookieDeIdioma(codigo: Codigo): string {
  return `${COOKIE}=${codigo}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
}
