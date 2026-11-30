# Portfólio Aero — instruções para o Claude Code

Portfólio pessoal (React 19 + TypeScript strict + Vite 8, CSS puro) apresentado como um Windows 7. Publicado na Vercel com três funções serverless em `api/`. Guia completo: [docs/GUIA.md](docs/GUIA.md).

## Critério de pronto

- `npm run check` precisa passar (lint, i18n, Prettier, testes, typecheck e build). O CI do GitHub roda o mesmo comando.
- Mudou `server/`, `src/lib/router.ts`, `src/lib/storage.ts` ou `src/data/spotifyFavorites.ts`? Ajuste ou acrescente o teste em `tests/`. Rede sempre simulada (`stubFetch` em `tests/helpers.ts`).
- Antes de publicar, `npm run placeholders` deve dizer "Nenhum placeholder encontrado."

## Regras do projeto

- **Bilíngue:** todo conteúdo em `src/data/portfolio.ts` tem `pt` e `en`; textos de interface ficam em `src/i18n/ui.ts`. Nada de texto solto no JSX (o `i18n:check` acusa). Exceção legítima: comentário `i18n-exempt`.
- **Imports com `.js` em `api/` e `server/`:** de propósito. A Vercel compila cada arquivo para `.js` e não reescreve o import; com `.ts` a função quebra (FUNCTION_INVOCATION_FAILED). Pelo mesmo motivo, `src/data/spotifyFavorites.ts` não importa nada.
- **CSP valendo (`vercel.json`):** nada de `<script>` embutido nem recurso de outro domínio sem incluí-lo na diretiva certa; senão o navegador bloqueia em produção.
- **Segredos:** só no servidor (`.env.local` e variáveis da Vercel). Nunca use o prefixo `VITE_` em credenciais.
- **`src/styles/orbs.css`** é cópia literal das receitas do `aero-ui-kit/`: não editar nem formatar.
- **Identidade visual:** moldura, controles de janela e orbes não mudam com o tema; o tema altera só o interior.
- **Acessibilidade:** manter foco no título a cada navegação, `prefers-reduced-motion`, `alt` em toda imagem e rótulos nos controles.
- **Imagens:** originais em `src/assets/originais/`; as versões otimizadas são geradas por `npm run images` (não edite as geradas à mão).
- **Finais de linha:** LF (`.gitattributes`).
