# Instruções para agentes

## Contexto do projeto

- Este projeto pertence à TheoBem, empresa de minimercado autônomo para condomínios.
- Use português do Brasil em todos os textos visíveis ao usuário.
- Preserve a identidade visual existente, incluindo cores, tipografia, logo e mascote Bemzinho.

## Limites de alteração

- Trabalhe somente no escopo solicitado.
- Não remova páginas, funcionalidades, configurações, imagens ou vídeos sem autorização explícita.
- Não altere textos institucionais, depoimentos, indicadores ou regras comerciais sem autorização.
- Não invente dados sobre clientes, preços, repasses, contratos, unidades ou resultados.
- Preserve integrações existentes e explique qualquer mudança estrutural relevante.
- Não faça commit, push ou deploy sem autorização quando o usuário solicitar revisão prévia.
- Nunca publique diretamente na branch `main` sem autorização explícita.

## Qualidade e segurança

- Priorize acessibilidade, responsividade, desempenho e SEO.
- Verifique desktop, tablet e celular ao alterar a interface.
- Respeite `prefers-reduced-motion` e mantenha navegação por teclado, foco visível, textos alternativos e HTML semântico.
- Não exponha chaves, senhas, tokens ou dados pessoais.
- Use `.env.example` apenas com nomes e valores de exemplo não secretos.
- Otimize novas imagens e vídeos antes de adicioná-los e preserve proporções e qualidade da marca.
- Evite dependências novas quando a plataforma atual já atender à necessidade.

## Validação e entrega

- Use pnpm como gerenciador de pacotes.
- Antes de finalizar, execute, quando disponíveis, `pnpm lint`, `pnpm test` e `pnpm build`.
- Corrija erros causados pela alteração e diferencie problemas preexistentes no relatório final.
- Verifique se não há segredos no código e mostre sempre o `git diff` ou um resumo fiel dele.
- Informe arquivos criados, alterados e removidos e os resultados dos comandos executados.

## Git

- Faça alterações em uma branch de trabalho, nunca diretamente em `main` sem autorização.
- Mantenha commits pequenos, objetivos e relacionados a uma única finalidade.
- Use os prefixos `feat:`, `fix:`, `design:`, `content:`, `refactor:`, `perf:` e `chore:`.
- Não reescreva o histórico, exclua branches ou descarte mudanças locais do usuário.
