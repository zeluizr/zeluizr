import { reactRouter } from "@react-router/dev/vite";
import { defineConfig, type Plugin } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

/**
 * O CSS vai inline no HTML (app/root.tsx). O @zeluizr/tokens traz o design system inteiro
 * (cerca de 500 variáveis); a página usa umas 20. Este plugin tira do CSS inline as
 * variáveis que nada usa, seguindo as dependências entre elas (--fondo → --p-papel…),
 * e os blocos que ficam vazios. Os valores continuam saindo dos tokens.
 */
function podarVariables(): Plugin {
  const declaracion = /(--[\w-]+)\s*:\s*([^;{}]*)(;|(?=\}))/g;
  const referencia = /var\(\s*(--[\w-]+)/g;

  function podar(css: string): string {
    const valores = new Map<string, string[]>();
    for (const [, nombre, valor] of css.matchAll(declaracion)) {
      valores.set(nombre, [...(valores.get(nombre) ?? []), valor]);
    }
    // Usadas fora das próprias declarações de variáveis.
    const sinDeclaraciones = css.replace(declaracion, "");
    const usadas = new Set([...sinDeclaraciones.matchAll(referencia)].map((m) => m[1]));
    const pendientes = [...usadas];
    while (pendientes.length) {
      const nombre = pendientes.pop()!;
      for (const valor of valores.get(nombre) ?? []) {
        for (const [, dep] of valor.matchAll(referencia)) {
          if (!usadas.has(dep)) {
            usadas.add(dep);
            pendientes.push(dep);
          }
        }
      }
    }
    let salida = css.replace(declaracion, (todo, nombre: string) => (usadas.has(nombre) ? todo : ""));
    // Blocos que ficaram vazios, de dentro para fora.
    let antes;
    do {
      antes = salida;
      salida = salida.replace(/[^{};]+\{\s*\}/g, "");
    } while (salida !== antes);
    return salida;
  }

  return {
    name: "podar-variables-css",
    enforce: "post",
    transform(code, id) {
      if (!/app\.css\?inline$/.test(id)) return null;
      const match = code.match(/^export default (".*")\s*;?\s*$/s);
      if (!match) return null;
      const css = JSON.parse(match[1]) as string;
      return { code: `export default ${JSON.stringify(podar(css))};`, map: null };
    },
  };
}

export default defineConfig({
  plugins: [reactRouter(), tsconfigPaths(), podarVariables()],
});
