// Configuração do serviço zeluizr.com no Railway (IaC). Esta partial só declara o próprio serviço;
// os outros serviços do projeto commente.me são geridos à parte. Variáveis ficam no painel do
// Railway (NPM_TOKEN é uma referência ao do serviço commente.me). Build pelo Railpack, sem Dockerfile.
//
//   railway config plan    revisar
//   railway config apply   aplicar (mudança de produção: só com o OK do Ze)
import { defineRailway, github, project, service } from "railway/iac";

export const partial = "zeluizr.com";

export default defineRailway(() => {
  const svc = service("zeluizr.com", {
    source: github("zeluizr/zeluizr", { branch: "main", checkSuites: false }),
    build: { builder: "RAILPACK" },
    deploy: { restartPolicyMaxRetries: 5 },
    start: "pnpm start",
    healthcheck: "/healthz",
    healthcheckTimeout: 120,
    // Os domínios que existem no painel (porta 8080, a do PORT): um apply sem eles pode tirá-los.
    // www redireciona para zeluizr.com pela regra do Cloudflare.
    domains: [
      { domain: "zeluizr.com", port: 8080 },
      { domain: "www.zeluizr.com", port: 8080 },
    ],
  });

  return project("commente.me", {
    variables: { managed: false },
    resources: [svc],
  });
});
