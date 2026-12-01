import { redirect } from "react-router";
import type { Route } from "./+types/idioma";
import { cookieDeIdioma, esCodigo, rutaDe } from "../i18n";

/**
 * O seletor de idioma do pé aponta aqui: guarda a escolha num cookie (que passa a valer sobre
 * a detecção pelo navegador e pelo país) e leva para a mesma página no idioma escolhido.
 * Sem JavaScript: é só um link.
 */
export function loader({ params }: Route.LoaderArgs) {
  if (!esCodigo(params.codigo)) throw new Response("Not Found", { status: 404 });
  return redirect(rutaDe(params.codigo), {
    status: 303,
    headers: { "Set-Cookie": cookieDeIdioma(params.codigo), "Cache-Control": "no-store" },
  });
}
