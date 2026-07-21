# Site institucional TheoBem

Primeira versão funcional do site institucional da TheoBem, construída com Next.js/Vinext, TypeScript e CSS responsivo, pronta para publicação pelo Sites.

## Rodar localmente

1. Instale as dependências com `pnpm install`.
2. Crie `.env.local` a partir de `.env.example`.
3. Rode `pnpm dev` e acesse a URL exibida.

## Conteúdo e edição

- Textos gerais e navegação: `data/site-content.ts`
- Perguntas frequentes: `data/faqs.ts`
- Hotspots da imagem: `data/hotspots.ts`
- Fluxos do Bemzinho: `data/benzinho-flows.ts`
- Componentes e interações: `components/SiteShell.tsx`
- Design system e responsividade: `app/globals.css`

Os indicadores e depoimentos permanecem deliberadamente como pendentes. Substitua-os somente por dados oficiais e conteúdo autorizado. Atualize também o domínio canônico `theobem.example` antes do lançamento definitivo.

## Integrações

O WhatsApp usa `NEXT_PUBLIC_WHATSAPP_URL`. O formulário possui validação local e um endpoint mock em `/api/proposta`; nenhuma informação é enviada a serviços externos. GA4, Meta Pixel e Tag Manager não estão ativos.

## Verificação e publicação

Use `pnpm lint`, `pnpm build` e `pnpm test`. A publicação é feita pela configuração em `.openai/hosting.json` usando o fluxo do Sites.
