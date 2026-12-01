import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx", { id: "home-es" }),
  route("pt", "routes/home.tsx", { id: "home-pt" }),
  route("en", "routes/home.tsx", { id: "home-en" }),
  route("idioma/:codigo", "routes/idioma.ts"),
  route("healthz", "routes/healthz.ts"),
] satisfies RouteConfig;
