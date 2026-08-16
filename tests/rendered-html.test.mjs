import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function readProjectFile(path) {
  return readFile(new URL(path, projectRoot), "utf8");
}

test("mantém os metadados institucionais da TheoBem", async () => {
  const layout = await readProjectFile("app/layout.tsx");

  assert.match(layout, /lang="pt-BR"/);
  assert.match(layout, /TheoBem/);
  assert.match(layout, /Minimercado autônomo em condomínios/);
  assert.match(layout, /application\/ld\+json/);
});

test("mantém a página inicial ligada ao componente principal", async () => {
  const [page, shell] = await Promise.all([
    readProjectFile("app/page.tsx"),
    readProjectFile("components/SiteShell.tsx"),
  ]);

  assert.match(page, /<HomePage\s*\/>/);
  assert.match(shell, /export function HomePage/);
  assert.match(shell, /href="\/solicitar-proposta"/);
  assert.match(shell, /href=\{whatsappUrl\}/);
});

test("mantém proteções básicas no formulário de proposta", async () => {
  const route = await readProjectFile("app/api/proposta/route.ts");

  assert.match(route, /body\.company/);
  assert.match(route, /body\.consent === true/);
  assert.match(route, /RESEND_API_KEY/);
  assert.match(route, /runtime\.DB/);
});

test("mantém regras responsivas e de movimento reduzido", async () => {
  const css = await readProjectFile("app/globals.css");

  assert.match(css, /@media\(max-width:1020px\)/);
  assert.match(css, /@media\(max-width:700px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /:focus-visible/);
});
