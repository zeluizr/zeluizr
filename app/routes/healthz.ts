// Healthcheck do Railway: uma versão que não responde 200 aqui não entra no ar.
export function loader() {
  return new Response("ok", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
