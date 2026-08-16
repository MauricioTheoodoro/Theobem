# Site institucional TheoBem

Site institucional da TheoBem, empresa de minimercado autônomo para condomínios. O projeto apresenta a marca, explica a operação, reúne conteúdo para síndicos e moradores e disponibiliza um formulário de solicitação de avaliação.

> Textos, imagens, indicadores, depoimentos e regras comerciais são conteúdo institucional. Altere-os somente com autorização da TheoBem.

## Tecnologias

- Next.js 16 e React 19 com App Router;
- TypeScript;
- Vinext e Vite;
- Cloudflare Workers e Cloudflare D1;
- Drizzle ORM;
- Tailwind CSS 4 via PostCSS e CSS próprio;
- ESLint e Node Test Runner.

## Requisitos

- Node.js 22.13 ou superior;
- pnpm 11.19 ou compatível;
- acesso aos serviços Cloudflare e Resend apenas para testar as integrações reais.

O gerenciador oficial do projeto é o pnpm. O `package-lock.json` foi mantido para preservar o histórico, mas não deve ser atualizado em conjunto com o `pnpm-lock.yaml`.

## Instalação

```bash
pnpm install
```

Copie `.env.example` para `.env.local` e preencha somente as variáveis necessárias. Nunca versione chaves ou tokens.

## Execução local

```bash
pnpm dev
```

Abra a URL exibida no terminal. O formulário de proposta exige o binding D1 e a chave do Resend para completar o envio; sem eles, o site continua acessível, mas o endpoint retorna indisponibilidade temporária.

## Comandos

| Comando | Finalidade |
| --- | --- |
| `pnpm dev` | Inicia o ambiente local com Vinext. |
| `pnpm lint` | Executa as regras do ESLint. |
| `pnpm build` | Gera o build de produção. |
| `pnpm test` | Gera o build e executa os testes automatizados. |
| `pnpm start` | Executa localmente o build gerado. |
| `pnpm db:generate` | Gera migrações do Drizzle a partir do schema. |

## Build

```bash
pnpm build
```

O build usa `vite.config.ts`, o Vinext e o plugin do Cloudflare. Os artefatos são gerados em `dist/` e não devem ser versionados.

## Deploy

O projeto atual está preparado para o fluxo de publicação do Sites sobre Cloudflare Workers. A configuração de bindings fica em `.openai/hosting.json`.

Antes de publicar:

1. substitua o domínio provisório `theobem.example` em metadata, sitemap, robots e dados estruturados pelo domínio oficial;
2. configure o binding `DB` para o Cloudflare D1;
3. configure `RESEND_API_KEY`, `LEADS_TO_EMAIL` e `LEADS_FROM_EMAIL` no ambiente de hospedagem;
4. confirme `NEXT_PUBLIC_WHATSAPP_URL`;
5. execute `pnpm lint`, `pnpm test` e `pnpm build`;
6. valide o formulário, SEO, acessibilidade e responsividade no ambiente de homologação.

Não faça deploy direto da branch `main` sem revisão e autorização.

## Estrutura de pastas

```text
app/          Rotas, layout, metadados, estilos globais e API
build/        Integração de build do ambiente Sites
components/   Componentes e seções visuais reutilizáveis
data/         Textos estruturados, FAQs, fluxos e hotspots
db/           Acesso ao banco e schema do Drizzle
drizzle/      Migrações versionadas do banco
examples/     Exemplos técnicos preservados para referência
public/       Logo, mascote, imagens, vídeos e demais assets
tests/        Testes automatizados
worker/       Entrada do Cloudflare Worker
```

Os principais pontos de entrada são `app/page.tsx`, `app/layout.tsx`, `components/SiteShell.tsx`, `app/api/proposta/route.ts` e `worker/index.ts`.

## Conteúdo e identidade visual

- Textos gerais e navegação: `data/site-content.ts`;
- perguntas frequentes: `data/faqs.ts`;
- hotspots: `data/hotspots.ts`;
- fluxos do Bemzinho: `data/benzinho-flows.ts`;
- componentes e interações: `components/SiteShell.tsx`;
- design system e responsividade: `app/globals.css`;
- orientações para assets: `public/README.md`.

Preserve as cores, o logo, o mascote Bemzinho, os textos autorizados e os arquivos de mídia existentes. Novos dados comerciais devem vir de uma fonte confirmada pela TheoBem.

## Fluxo de desenvolvimento

1. Atualize a branch base sem reescrever o histórico.
2. Crie uma branch de trabalho; não desenvolva diretamente em `main`.
3. Faça mudanças pequenas e focadas.
4. Revise o `git diff`.
5. Execute lint, testes e build.
6. Use mensagens de commit como `feat:`, `fix:`, `design:`, `content:`, `refactor:`, `perf:` ou `chore:`.
7. Abra um pull request para revisão antes de integrar a alteração.
