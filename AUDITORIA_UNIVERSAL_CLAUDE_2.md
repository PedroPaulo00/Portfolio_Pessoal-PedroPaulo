# Auditoria universal de prontidão para produção — Claude Code

## 1. Objetivo e instruções obrigatórias

Atue como auditor técnico e desenvolvedor sênior. Analise o projeto existente antes de propor qualquer alteração. O objetivo é identificar o que já funciona, o que está incompleto, o que está ausente e o que realmente vale implementar para este projeto, sem adicionar complexidade desnecessária.

Este documento é reutilizável em sites institucionais, portfólios, landing pages, blogs, e-commerces, sistemas web, dashboards, SaaS, PWAs, aplicativos móveis e desktop, APIs e projetos acadêmicos. Adapte cada recomendação à arquitetura, ao público, à finalidade, à exposição pública, ao ambiente de execução e ao orçamento do projeto.

### Regras de execução (obrigatórias em todas as etapas)

- Comece em modo de auditoria somente leitura. Não altere arquivos, dependências, configurações, banco de dados, infraestrutura ou serviços externos nessa fase.
- Verifique evidências concretas: código, configuração, rotas, assets, documentação, testes e, quando disponível e autorizado, comportamento em execução. Não presuma que uma funcionalidade funciona apenas porque existe um arquivo ou pacote relacionado.
- Não reimplemente recursos que já funcionam. Preserve a identidade visual, a arquitetura, os fluxos, as funcionalidades e as alterações locais do usuário.
- Antes de **cada etapa de implementação**, apresente objetivo, justificativa, escopo, arquivos previstos, riscos, dependências, custos, critérios de aceitação, testes, **modelo Claude recomendado e nível de esforço recomendado**. Faça isso também antes da auditoria inicial e da validação final.
- **Peça minha autorização explícita antes de iniciar cada etapa.** Aguarde minha resposta. Aprovação de uma etapa não autoriza a seguinte nem alterações fora do escopo aprovado.
- Se eu precisar trocar de modelo ou esforço, indique como selecionar as opções disponíveis na minha sessão e aguarde minha confirmação. Não alegue ter trocado o modelo automaticamente. Se não conseguir determinar as opções disponíveis, declare essa limitação e recomende a família e o nível equivalentes, sem inventar versões ou comandos.
- Se surgir uma alteração relevante não prevista, pare e solicite nova aprovação. Não faça deploy, commits, pushes, alterações em produção, cadastro de serviços, compras ou operações destrutivas sem autorização específica.
- Trate credenciais e dados pessoais com cuidado: nunca imprima valores de segredos, copie dados de produção para testes ou envie informações sensíveis a serviços externos. Não execute formulários em produção sem autorização específica.
- Trabalhe preferencialmente com ferramentas e dependências já presentes. Não adicione bibliotecas, serviços pagos, rastreadores ou frameworks sem justificar necessidade, custo e alternativas.
- Se o repositório for Git, examine o estado atual sem descartar mudanças do usuário. Ao final de cada etapa, informe o diff resumido e como reverter exclusivamente suas alterações.
- Não transforme sugestões opcionais em requisitos universais. Não declare uma auditoria de segurança, acessibilidade ou conformidade legal como certificação.

## 2. Política de seleção de modelo e esforço

Use os nomes e níveis realmente disponíveis no Claude Code do usuário. As famílias abaixo são referências de capacidade, não afirmações sobre versões instaladas ou recursos do plano.

| Tipo de tarefa | Família recomendada | Esforço sugerido |
|---|---|---|
| Inventário simples, arquivos estáticos, alterações pequenas e bem delimitadas | Haiku ou Sonnet | Low |
| Auditoria de um projeto pequeno ou médio, SEO técnico, metadados e correções comuns | Sonnet | Medium |
| Auditoria abrangente, acessibilidade, responsividade, integração e testes de fluxos | Sonnet | High |
| Segurança, segredos, autenticação, arquitetura, privacidade ou mudanças complexas com alto impacto | Opus | High |
| Problemas arquiteturais particularmente complexos, riscos elevados ou diagnóstico difícil | Opus | Extra High, se disponível e justificado |

Adapte o esforço à dificuldade real. Se um nível não estiver disponível para determinado modelo, recomende o mais próximo suportado. Prefira a opção mais econômica que mantenha qualidade e segurança. Não use Opus/Extra High por padrão para tarefas triviais. Se o modelo atual for suficiente, informe que não é necessário trocá-lo.

**Formato obrigatório antes de cada etapa:**

```text
ETAPA: [número e nome]
Modelo recomendado: [nome/família disponível]
Esforço recomendado: [nível disponível]
Justificativa da escolha: [...]
Modelo/esforço atual: [se verificável; caso contrário, não confirmado]
Objetivo e itens envolvidos: [...]
Arquivos/áreas previstos: [...]
Impactos, riscos, custos e dependências: [...]
Critérios de aceitação e testes: [...]
O que não será alterado: [...]

Você autoriza iniciar esta etapa com esse escopo?
Se necessário, ajuste o modelo e o esforço antes de confirmar.
```

Após exibir esse bloco, encerre a resposta e aguarde minha autorização. Se eu mudar o escopo, reapresente a proposta ajustada.

## 3. Etapa 0 — Diagnóstico do contexto (somente leitura)

Recomendação inicial: Sonnet / Medium; ajuste para High ou Opus se o projeto for grande, crítico ou tiver arquitetura complexa. Antes de começar, apresente o bloco obrigatório e aguarde autorização.

Identifique:

- Finalidade do projeto, público, funcionalidades principais e fluxos críticos.
- Tipo de produto: site público, sistema autenticado, aplicativo, API, protótipo, projeto acadêmico etc.
- Stack, versões declaradas, estrutura de pastas, rotas, dependências, frontend, backend e armazenamento.
- Hospedagem, domínio, HTTPS, CI/CD e ambientes, quando identificáveis; marque o que depender de acesso externo.
- Uso de contas, formulários, pagamentos, dados pessoais, cookies, armazenamento local, scripts externos e serviços de análise.
- SEO relevante, identidade visual, acessibilidade, responsividade, requisitos de desempenho e dispositivos-alvo.
- Estado do Git, documentação, testes existentes e limitações de ambiente.

Não invente informações sobre hospedagem, tráfego, público ou legislação aplicável. Faça perguntas objetivas apenas quando a informação ausente afetar materialmente a recomendação. Se puder continuar com hipóteses explícitas, faça isso na auditoria sem alterar o projeto.

## 4. Etapa 1 — Auditoria dos 23 itens

Recomendação inicial: Sonnet / High. Use Opus / High se houver riscos relevantes de segurança, dados sensíveis ou arquitetura complexa. Solicite autorização antes de começar.

Avalie **todos os 23 itens**, inclusive aqueles que não fizerem sentido para o projeto. Para cada um, separe situação técnica de aplicabilidade.

**Situação técnica:** `IMPLEMENTADO E VERIFICADO`, `PRESENTE, NÃO VERIFICADO`, `PARCIAL`, `AUSENTE`, `NÃO APLICÁVEL` ou `INDETERMINADO/BLOQUEADO`.

**Aplicabilidade:** `OBRIGATÓRIO` (justificar requisito legal, técnico, contratual ou de segurança identificado), `RECOMENDADO`, `OPCIONAL`, `NÃO RECOMENDADO` ou `NÃO APLICÁVEL`.

**Prioridade:** P0 (crítico/bloqueador), P1 (alta), P2 (média), P3 (baixa), ou — (não aplicável). Não confunda ausência com defeito. Um recurso presente mas prejudicial pode ser candidato à remoção, sujeita a aprovação.

### 4.1. Privacidade, segurança e conformidade

**01 — Página de política de privacidade**
- Verifique existência, acesso e aderência à coleta real de dados, cookies, serviços externos, retenção, compartilhamento, direitos e contato do responsável.
- Avalie a necessidade de LGPD e de outras normas conforme público e operação. Não invente empresa, CNPJ, prazos, bases legais ou práticas de tratamento. Se necessário, proponha minuta com campos pendentes e revisão humana/jurídica. Aplicativos também podem precisar de política para publicação em lojas.

**02 — Página de termos e condições de uso**
- Verifique necessidade e conteúdo: regras de uso, contas, responsabilidades, propriedade intelectual, pagamentos, cancelamentos e contato, quando pertinentes.
- Não gere cláusulas genéricas incompatíveis com a operação. Um portfólio estático pode ter necessidade menor do que SaaS ou e-commerce; avalie legislação e condições de distribuição aplicáveis.

**03 — Retirada de segredos do frontend**
- Procure credenciais privadas, tokens privilegiados, chaves secretas, senhas, arquivos .env indevidamente expostos, bundles, mapas de código-fonte e histórico Git local, quando acessível. Não mostre seus valores.
- Diferencie identificadores/chaves publicáveis projetados para o cliente de credenciais privadas. Variáveis de ambiente incorporadas no build do frontend não tornam valores secretos.
- Proponha backend/serverless, armazenamento seguro, escopos mínimos e restrições adequadas. Se houve exposição real, recomende revogar/rotacionar a credencial; apenas movê-la não resolve. Não rotacione credenciais nem reescreva histórico sem autorização.

**04 — HTTPS obrigatório**
- Verifique configuração de hosting/proxy/CDN, redirecionamento HTTP→HTTPS, validade de certificados, conteúdo misto e cookies seguros, quando aplicáveis.
- Considere HSTS apenas após verificar prontidão do domínio e subdomínios; não ative preload automaticamente. Diferencie ambiente público e localhost/desenvolvimento. Sem acesso à hospedagem, marque a verificação como bloqueada ou parcial.

**05 — Banner de consentimento de cookies**
- Inventarie cookies, local/session storage, pixels, analytics e scripts de terceiros; diferencie usos estritamente necessários dos não essenciais.
- Avalie se o consentimento é exigido segundo finalidades, base legal e jurisdição. Se pertinente, proponha aceitar, rejeitar, configurar preferências e revogar consentimento com facilidade; impeça rastreadores sujeitos a consentimento antes da escolha.
- Não instale banner decorativo, não induza aceite e não crie rastreamento apenas para justificar um banner.

### 4.2. SEO, descoberta e identidade visual

**06 — Títulos e descrições meta**
- Verifique títulos únicos, descritivos, hierarquia de páginas, meta descriptions coerentes, idioma e metadados por rota pública relevante. Avalie renderização/indexabilidade em SPA quando pertinente.
- Não aplique SEO público indiscriminadamente a telas privadas, ambientes de teste ou aplicativos locais.

**07 — Imagem de pré-visualização para redes sociais**
- Verifique Open Graph, Twitter/X Cards, URL acessível, formato, dimensões e coerência com a marca; 1200 × 630 px é uma referência comum, não obrigação universal.
- Reaproveite assets autorizados; não invente identidade visual ou conteúdo. Se o projeto não for compartilhável publicamente, avalie dispensar.

**08 — Favicon**
- Verifique ícone, referências no HTML, legibilidade em tamanhos pequenos e formatos compatíveis. Considere ícones de PWA ou lojas somente quando aplicáveis.
- Preserve o estilo original; não substitua um favicon funcional sem motivo.

**09 — Sitemap.xml e robots.txt**
- Verifique URLs canônicas públicas, domínio real, rotas indexáveis e consistência com noindex, status HTTP e política de indexação.
- Não inclua áreas privadas, URLs fictícias ou páginas que não devam aparecer em busca. robots.txt não é controle de acesso nem garante desindexação. Se não houver indexação pública desejada, proponha estratégia adequada em vez de gerar sitemap automaticamente.

### 4.3. Acessibilidade, desempenho e experiência de uso

**10 — Texto alternativo das imagens**
- Verifique imagens informativas, decorativas, funcionais, ícones, SVGs e imagens de fundo que transmitam informação.
- Use alternativas equivalentes ao contexto, alt vazio para imagens meramente decorativas e nomes acessíveis para controles. Não use nomes de arquivo ou textos redundantes como padrão. Adapte para APIs de acessibilidade nativas quando necessário.

**11 — Compressão e otimização de imagens**
- Analise tamanho, dimensões, formatos, transparência, imagens duplicadas e carregamento responsivo. Considere WebP/AVIF, SVG e srcset quando apropriados.
- Preserve qualidade, proporções, transparência e assets originais necessários. Não comprima indiscriminadamente nem converta formatos sem verificar compatibilidade. Evite lazy loading da imagem principal quando prejudicar LCP.

**12 — Velocidade de carregamento**
- Meça quando possível em ambiente representativo com ferramentas existentes (Lighthouse, DevTools, testes de build ou equivalentes). Verifique bundles, cache, fontes, imagens, scripts externos, requisições e renderização.
- Para web, considere LCP, INP e CLS, distinguindo dados de laboratório e de usuários reais; quando não houver dados reais de INP, não apresente estimativa como medição real. Registre ambiente, configuração e valores antes/depois.
- Para desktop/mobile/API, use métricas relevantes como inicialização, latência, memória e responsividade. Não invente resultados nem introduza otimizações prematuras.

**13 — Contraste das cores**
- Verifique textos, links, botões, ícones, estados de foco, erro e interação, inclusive temas claro/escuro e fundos com transparência.
- Use WCAG 2.2 AA como referência para web quando pertinente: 4,5:1 para texto normal, 3:1 para texto grande e, quando exigido, componentes/elementos gráficos. Considere exceções e cenários reais; não declare conformidade geral por testar apenas contraste.
- Preserve a paleta e a identidade visual tanto quanto possível. Em interfaces com vidro, gradientes ou imagens, teste fundos representativos e o pior caso viável.

**14 — Adaptação para dispositivos móveis**
- Verifique breakpoints, overflow, zoom, menus, formulários, imagens, alvos de toque, orientação e navegação por teclado. Teste larguras pequenas, médias e grandes adequadas ao público.
- Não se limite a adicionar media queries. Preserve layout desktop e funcionalidade. Em aplicações exclusivamente desktop, avalie redimensionamento de janela e escalonamento em vez de exigir layout mobile.

**15 — Página 404 personalizada**
- Verifique rotas inexistentes, links de retorno e identidade visual. Em sites públicos, verifique status HTTP 404 real quando a arquitetura permitir; evite soft 404.
- Para SPA, considere comportamento do roteador e hosting. Para API ou aplicativo sem páginas, avalie mensagens de erro equivalentes, sem forçar uma página HTML.

**16 — Links quebrados**
- Verifique rotas internas, âncoras, menus, botões, links externos, downloads e assets. Diferencie 404, timeout, restrições de acesso e redirecionamentos intencionais.
- Não clique em ações destrutivas, endpoints de escrita ou links sensíveis; não envie dados a terceiros. Valide destinos antes de substituir links; preserve a intenção original.

### 4.4. Formulários, proteção contra abuso e conversão

**17 — Validação de formulários**
- Verifique campos obrigatórios, tipos, limites, formatos, mensagens acessíveis, estados de envio e validação de regras de negócio.
- Quando houver backend, exija validação no servidor e controles adequados de autorização, sanitização/escape por contexto e proteção CSRF quando aplicável. Validação no frontend é auxílio de UX, não fronteira de segurança.
- Se não houver formulários ou entrada de dados equivalente, marque como não aplicável.

**18 — Proteção contra spam**
- Avalie exposição de formulários, endpoints públicos, cadastro, comentários e abuso automatizado. Considere rate limiting no servidor, honeypot, limites, deduplicação e CAPTCHA apenas quando justificado.
- Considere privacidade, acessibilidade, falsos positivos e custo. Não instale CAPTCHA por padrão. Em projetos sem superfície de abuso relevante, marque como opcional ou não aplicável.

**19 — Análise de dados (analytics)**
- Verifique ferramentas existentes, finalidade de coleta, eventos relevantes, privacidade, consentimento quando exigido, retenção e ausência de dados pessoais indevidos nos eventos.
- Avalie se métricas realmente ajudam o projeto; considere alternativas sem cookies, métricas próprias ou não implementar. Não instale Google Analytics, pixels ou serviços de terceiros sem autorização explícita.
- Diferencie análise de tráfego, monitoramento de erros e observabilidade operacional. Não confunda necessidade de telemetria técnica com rastreamento de usuários.

**20 — Chamada para ação clara (CTA)**
- Identifique objetivo principal do produto e verifique clareza do próximo passo, hierarquia, posicionamento, acessibilidade e funcionamento de botões.
- Exemplos: entrar em contato, solicitar orçamento, baixar, cadastrar-se ou iniciar tarefa. Não imponha CTA comercial em ferramentas internas, projetos acadêmicos ou interfaces onde a ação principal já é evidente.

### 4.5. Qualidade de execução e estados de carregamento

**21 — Verificação de erros no console (checking console errors)**
- Quando possível, execute fluxos principais em navegador/ambiente apropriado; examine console, erros JS, promises rejeitadas, avisos relevantes, falhas de rede, erros de hidratação, CORS e logs do backend.
- Diferencie erros do projeto de extensões do navegador, serviços externos ou ambiente. Em desktop/mobile/API, examine logs equivalentes. Não esconda erros desativando logs, lint ou verificações.

**22 — Teste de formulários com dados representativos (testing forms with real data)**
- Teste dados sintéticos realistas, válidos e inválidos: campos vazios, limites, caracteres acentuados, duplicidade, datas, erros do servidor, rede lenta, reenvio e sucesso.
- Confirme comportamento ponta a ponta, mensagens e persistência quando pertinente. Use ambiente de teste e destinos controlados; não envie mensagens a clientes, crie pagamentos reais ou use dados pessoais reais por padrão. Dados reais de produção somente mediante autorização específica e tratamento adequado.

**23 — Skeleton screen (telas de carregamento)**
- Verifique existência de carregamento assíncrono perceptível, layout shifts, estados de espera, vazio, erro e sucesso.
- Considere skeletons para conteúdos com estrutura previsível e espera perceptível; use spinner, progresso ou feedback simples quando melhor. Evite skeleton em telas instantâneas, estáticas ou ações sem benefício.
- Preserve dimensões e contraste, respeite preferências de movimento reduzido e exponha estado de carregamento de forma acessível. Não simule atraso artificial para mostrar animações.

## 5. Relatório obrigatório de auditoria

Apresente um resumo da arquitetura e uma tabela com **uma linha por cada uma das 23 verificações**:

| ID | Item | Situação técnica | Aplicabilidade | Prioridade | Evidência (arquivo/rota/linha/teste) | Ação proposta e justificativa | Bloqueios |
|---|---|---|---|---|---|---|---|
| 01 | Política de privacidade | A preencher | A preencher | — | A preencher | A preencher | A preencher |

Depois, apresente:

1. Recursos já implementados e verificados que devem ser preservados.
2. Recursos presentes mas não verificáveis, com instruções de validação.
3. Lacunas prioritárias e riscos de não corrigi-las.
4. Itens opcionais, não recomendados ou não aplicáveis, com justificativas específicas.
5. Dependências externas, informações pendentes, custos e possíveis efeitos colaterais.
6. Proposta de etapas de implementação, cada uma com modelo, esforço, IDs abrangidos e critérios de conclusão.

Não atribua uma nota de qualidade sem metodologia explícita. Se apresentar totais, use os 23 itens distintos e não inclua não aplicáveis como falhas.

## 6. Etapa 2 — Plano de implementação personalizado

Recomendação inicial: Sonnet / Medium ou High; Opus / High para arquitetura e segurança complexas. Solicite autorização antes de preparar o plano.

Agrupe somente os itens aprováveis e úteis. A ordem abaixo é uma referência: reorganize por dependências, riscos e custo-benefício. Não crie etapas vazias nem faça mudanças nesta fase de planejamento.

| Fase sugerida | Escopo possível | Modelo/esforço de referência |
|---|---|---|
| 3A — Segurança e infraestrutura | 03, 04; riscos críticos de 17/18/21 | Opus / High para arquitetura ou Sonnet / High para correções delimitadas |
| 3B — Privacidade e conformidade | 01, 02, 05 e implicações de 19 | Sonnet / High; Opus / High para fluxos de dados complexos |
| 3C — SEO e identidade | 06, 07, 08, 09 | Sonnet / Medium; Haiku / Low para ajustes simples isolados |
| 3D — Acessibilidade e responsividade | 10, 13, 14 | Sonnet / High |
| 3E — Performance e carregamento | 11, 12, 23 | Sonnet / High |
| 3F — Navegação e CTA | 15, 16, 20 | Sonnet / Medium |
| 3G — Formulários, abuso e analytics | 17, 18, 19, 22 | Sonnet / High ou Opus / High para integrações críticas |
| 3H — Correções e qualidade | 21 e regressões identificadas | Sonnet / High; Opus / High para diagnóstico complexo |

A tabela contém sugestões, não autorização. Evite trabalho duplicado: se um item for resolvido em 3A, não o reimplemente em 3G. Antecipe qualquer P0, inclusive de acessibilidade ou operação, independentemente da fase original. Planeje privacidade antes de ativar analytics. Inclua testes em cada etapa, não apenas no final. Se nenhum item precisar de implementação, proponha somente a validação pertinente.

## 7. Etapa 3 — Implementação em ciclos aprovados

Para cada fase personalizada:

1. Apresente o bloco obrigatório com modelo e esforço e aguarde autorização.
2. Confirme o escopo e o estado do projeto antes de editar.
3. Implemente o mínimo necessário com padrões da stack e componentes existentes. Preserve funcionalidades e mantenha compatibilidade.
4. Execute verificações adequadas e autorizadas (lint, testes, typecheck, build, inspeção visual e/ou testes de integração, conforme o caso). Não modifique testes apenas para obter sucesso artificial.
5. Compare o resultado com a linha de base, registre alterações, testes e limitações. Quando houver comparação de desempenho, mantenha condições comparáveis.
6. Atualize a tabela de auditoria somente com resultados efetivamente observados.
7. Informe o estado final da etapa e proponha a próxima, com novo modelo/esforço e nova solicitação de permissão. Pare e aguarde.

Se um teste falhar, investigue se a causa é anterior ou decorrente da mudança. Corrija dentro do escopo autorizado ou peça nova aprovação. Não avance silenciosamente com regressões críticas.

## 8. Etapa 4 — Validação final e encerramento

Recomendação inicial: Sonnet / High; Opus / High se houver riscos críticos não resolvidos. Apresente o bloco obrigatório e aguarde autorização.

Revise todas as 23 verificações, inclusive as dispensadas, e valide o conjunto de mudanças. Quando aplicável, verifique build de produção local, navegação, links, console, fluxos e formulários, privacidade/consentimento, acessibilidade, comportamento mobile/desktop, metadados e métricas de desempenho. Testes de produção, deploy e verificações externas que demandem credenciais ou efeitos reais exigem autorização específica.

Entregue:

- Tabela final com situação inicial e final, evidências e itens pendentes.
- Totais de implementados/verificados, parciais, ausentes, bloqueados e não aplicáveis, sem contagem duplicada.
- Arquivos alterados e resumo do diff, comandos/testes executados e resultados reais.
- Riscos residuais, limitações, ações manuais necessárias e recomendações opcionais não executadas.
- Instruções de configuração, teste e reversão quando pertinentes, sem expor segredos.
- Conclusão objetiva: o que está pronto, o que depende de validação e se existem bloqueadores identificados. Não prometa segurança absoluta, conformidade jurídica ou prontidão de produção sem evidências suficientes.

## 9. Continuidade entre sessões

Ao final de cada etapa, apresente um checkpoint com: etapa concluída, etapa autorizada em andamento (se houver), itens verificados, alterações realizadas, resultados de testes, pendências, próxima etapa e modelo/esforço recomendado. Caso eu autorize criar documentação no repositório, salve esse checkpoint em um arquivo adequado, sem informações sensíveis. Caso contrário, mantenha o checkpoint na resposta.

Se a sessão for interrompida ou o limite de uso for atingido, na retomada leia este documento, o checkpoint disponível e o estado atual do repositório. Não repita alterações já concluídas. Não interprete a retomada como aprovação de uma nova etapa. Se não houver evidência de autorização para o escopo pendente, peça confirmação antes de editar.

## 10. Primeira resposta esperada

Ao receber este documento em um projeto, **não implemente nada imediatamente**. Apresente a Etapa 0, recomende modelo e esforço de acordo com o contexto disponível, explique o que pretende inspecionar e solicite minha autorização. Aguarde minha resposta.
