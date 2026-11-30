# Recursos de terceiros: inventário e decisões

Registro do que o site publica e não é de autoria do dono, com a situação de cada item.
Não é parecer jurídico. Atualize esta lista ao acrescentar ou trocar um recurso.

## Decisão em vigor

**Fonte Frutiger: mantida por enquanto (decisão do dono, 30/11/2026).** É a identidade visual do
site. O risco está aceito e conhecido: a licença de redistribuição não foi confirmada, os arquivos
estão no repositório público (`aero-ui-kit/fonts/`) e o site serve as versões WOFF e WOFF2. O
metadado dos arquivos diz "Copyright 1989,1990 URW". Se o detentor dos direitos pedir a retirada,
ou antes de qualquer uso comercial, siga um dos caminhos abaixo.

Caminhos para resolver, quando decidir:

1. **Licenciar:** comprar a licença _web_ da fonte com quem detém os direitos e guardar o
   comprovante em `aero-ui-kit/fonts/` (ex.: `LICENCA.pdf`).
2. **Trocar:** usar uma fonte humanista sob licença livre (SIL OFL), trocar os `@font-face` em
   `src/styles/fonts.css`, conferir a aparência e tirar os arquivos da Frutiger do repositório.
   Eles continuariam no histórico do Git; apagá-los de lá exige reescrever o histórico.

## Inventário

| Recurso                                                                                         | Onde                                                            | Vai para o site?        | Situação                                                          |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------- | ----------------------------------------------------------------- |
| Fonte Frutiger (400 e 700)                                                                      | `aero-ui-kit/fonts/`                                            | Sim (WOFF/WOFF2)        | Licença não confirmada; mantida (decisão acima)                   |
| Sons do sistema do Windows 7                                                                    | `src/assets/audio/sistema/`                                     | Sim                     | Obra da Microsoft; uso como homenagem, sem licença                |
| Animação de inicialização do Windows                                                            | `src/assets/video/win_boot.mp4`                                 | Sim                     | Obra da Microsoft; sem licença                                    |
| Logo do Windows (botão Iniciar)                                                                 | `src/assets/brands/start-logo.png`                              | Sim                     | Marca registrada da Microsoft                                     |
| Ícones de programas (MSN, Media Player, Clippy, Lixeira, Meu computador) e skin do Media Player | `src/assets/desktop/`                                           | Sim                     | Marcas e obras da Microsoft                                       |
| BonziBuddy                                                                                      | `src/assets/desktop/bonzi*`                                     | Sim                     | Marca de terceiros                                                |
| Ícones de jogos (Minecraft, The Sims, Counter-Strike)                                           | `src/assets/desktop/`                                           | Sim                     | Marcas de terceiros                                               |
| Logo do DVD Video                                                                               | `src/assets/desktop/dvd-logo.webp`                              | Sim                     | Marca de terceiros                                                |
| Escudo do Corinthians (Lixeira)                                                                 | `src/assets/desktop/lixeira-conteudo.webp`                      | Sim                     | Marca de terceiros                                                |
| GIFs do Club Penguin                                                                            | `src/assets/spotify/club-penguin*`                              | Sim                     | Obra da Disney                                                    |
| Logo do Spotify                                                                                 | `src/assets/brands/spotify-*`                                   | Sim                     | Marca; seguir as diretrizes de marca do Spotify Developer         |
| Logos de contato (Gmail, Hotmail, Instagram, WhatsApp, GitHub, Facebook)                        | `src/assets/contato/`                                           | Sim                     | Marcas de terceiros, usadas para identificar o canal              |
| _A Noite Estrelada_ (Van Gogh)                                                                  | `src/assets/desktop/noite-estrelada.webp`                       | Sim                     | Domínio público                                                   |
| Ícones de tecnologias                                                                           | `src/assets/tech/`                                              | Sim                     | Devicon (MIT) e Simple Icons (CC0); marcas dos donos              |
| Capas e fotos do Spotify                                                                        | carregadas do Spotify                                           | Sim (do servidor deles) | Servidas pelo Spotify pela API oficial                            |
| Imagens de referência do kit                                                                    | `aero-ui-kit/referencias/`, `src/assets/originais/referencias/` | Não                     | Capturas de tela de terceiros, só no repositório                  |
| Bibliotecas (React, React DOM, scheduler, @vercel/analytics)                                    | `node_modules`                                                  | Sim                     | MIT                                                               |
| Música de fundo                                                                                 | `src/assets/audio/som-fundo-loop.mp3`                           | Sim                     | Declarada como do dono em `LICENSE`; confirme se a gravação é sua |
| Fotos, textos e logos dos projetos                                                              | `src/assets/`                                                   | Sim                     | Do dono (todos os direitos reservados, ver `LICENSE`)             |

Os créditos visíveis ficam no [README](../README.md#créditos) e as exclusões da licença do código, no
[LICENSE](../LICENSE). Créditos e homenagem **não** concedem direitos de uso.
