// Atualiza a cópia local do perfil público do GitHub (dados e avatar) usada pelo site.
// O site não chama a API do GitHub em produção: lê app/data/github.json e o avatar em
// app/assets/. Rode depois de mudar o perfil: `pnpm github` e faça o commit.
import { writeFile } from "node:fs/promises";

const USUARIO = "zeluizr";
const res = await fetch(`https://api.github.com/users/${USUARIO}`, {
  headers: { Accept: "application/vnd.github+json", "User-Agent": "zeluizr.com" },
});
if (!res.ok) throw new Error(`GitHub respondeu ${res.status}`);
const u = await res.json();

const dados = {
  login: u.login,
  nombre: u.name,
  empresa: u.company,
  sitio: u.blog,
  ubicacion: u.location,
  bio: u.bio,
  perfil: u.html_url,
  avatar: u.avatar_url,
  actualizado: new Date().toISOString().slice(0, 10),
};
await writeFile(new URL("../app/data/github.json", import.meta.url), JSON.stringify(dados, null, 2) + "\n");

// Avatar em 128 px (1x de 64) e 256 px (2x); o GitHub serve JPEG.
for (const tam of [128, 256]) {
  const img = await fetch(`${u.avatar_url}&s=${tam}`);
  if (!img.ok) throw new Error(`avatar ${tam}: ${img.status}`);
  await writeFile(new URL(`../app/assets/avatar-${tam}.jpg`, import.meta.url), Buffer.from(await img.arrayBuffer()));
}
console.log("github.json e avatar atualizados:", dados.actualizado);
