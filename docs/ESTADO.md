# Continuidade · 12 de dezembro de 2026

## Entrega do site comercial · main

Seis páginas de serviço, perguntas frequentes, privacidade e página 404. Build e tipos passaram com Node 24. Chromium passou em cinco larguras na página inicial e no percurso de modernização. Testámos ainda os seis encaminhamentos para o briefing e o erro 404. A captura anterior antecede esta entrega.

Próximo passo do responsável — importar main na Vercel como Next.js, raiz ./ e Node 24. Validar a prévia e, se desejado, configurar GWD_CONTACT_EMAIL com uma caixa pública. Sem essa variável só há download do briefing. Não foram alterados DNS, alojamento ou serviços externos.

## Identidade · decisão aprovada em 12 de dezembro de 2026

Assinatura institucional da GoWorld.Digital aprovada pelo responsável do projeto.

- EN — **Learn. Create. Sell. Grow.**
- PT — **Aprende. Cria. Vende. Cresce.**

A assinatura aplica-se à GWD. A integração segue o Atlas-Communities e limita-se à referência pública ao campus. Esta decisão não altera a assinatura do AtlasClub, não aprova uma licença Enterprise e não cria organizações ou partilha de dados.

## Fecho institucional · Agência

Ver [fronteiras das marcas](MARCAS.md). O site inclui briefing local, ligação ao campus, assinatura PT/EN e percursos de diagnóstico, lançamento e modernização. A área demo saiu da navegação principal. O catálogo permanece consultável. Build, TypeScript e Chromium passaram nas cinco larguras abaixo, incluindo a seleção de modernização e download do briefing. A captura de referência está em site-pt.webp.

Antes da publicação, confirmar o contacto, testar o link de email com destinatário aprovado, rever o conteúdo em prévia GoWorld-Digital e fazer QA independente. A página não envia mensagens diretamente. Não assumir que a equipa Vercel está ligada nem que o domínio já foi migrado.

## Ponto de partida

- V1 estática congelada em 61aaaa0216ca9df1cef9b740480e20fb00c09589. Migração funcional em 3d6f3768172f0e63d9ddabc182183032af2ac68f. Confirmar a revisão atual com `git log -5 --oneline` antes de assumir que este ponto continua atual.
- A V2 mantém o conceito Orbit, símbolo lima, seis estudos WebP, efeito ASCII, navegação por teclado e arrasto, reel, animação tipográfica, duas landing pages e shader WebGL. O código interativo da V1 foi preservado em scripts do navegador. A página, o catálogo e as novas rotas usam App Router.
- Uma só fonte para os produtos alimenta página inicial, Market, ficha demo e API. A seleção por URL só aceita IDs existentes. A demo não representa propriedade de um produto.
- O guia usa três áreas e três objetivos. Não faz pedidos de IA. O nome opcional fica no navegador e no ficheiro descarregado. Não há recolha de leads nem envio para terceiros.
- Não foi criada infraestrutura de pagamentos, autenticação, IA, email, CRM ou base de dados. Nenhum fornecedor ou preço está aprovado por este código.

## Evidência local

Build de produção e verificação de tipos concluídos em Linux, Node 24.24.0. Teste em Chromium 158 com larguras 360, 390, 768, 1024 e 1440 px. A versão final do teste confirmou imagens carregadas e visíveis segundo o CSS, seleção com setas, diálogos, reel, mudança de demonstrações, catálogo, área demo, encaminhamento para comércio, download do plano e respostas das APIs. Revisão visual por amostragem. Corrigida a entrada do carrossel que escondia os cartões até atingir o limite de visibilidade.

Ainda por testar em equipamento real, Safari, Firefox, leitor de ecrã, zoom, rede lenta, falha WebGL e prévia Vercel. Não há auditoria externa, métricas de campo ou prova de disponibilidade pública. O teste com larguras reduzidas não simula todos os gestos táteis.

## Infraestrutura e decisões em aberto

A conta indicada pelo responsável é **GoWorld-Digital**. Não assumir que a conta GitHub e a equipa Vercel têm a mesma autorização. A tentativa anterior de importar o repositório privado pela equipa AtlasHub encontrou a limitação do plano Hobby. Não alterar visibilidade do GitHub ou contratar planos para resolver isso. Na última verificação, o domínio raiz estava no projeto anterior gwd, com DNS na Cloudflare. Reconfirmar tudo antes de qualquer operação. Manter app.goworld.digital e email intactos.

Faltam decisões sobre operador comercial, canal de contacto, idiomas completos, domínio de autenticação, retenção, fornecedores, orçamento e preços. O inglês é apenas uma síntese. A Biblioteca e a demonstração são públicas. Não apresentar a área como autenticada.

## Próximo agente

1. Confirmar branch, diferenças locais, instruções e issues. Reproduzir os testes de referência.
2. Executar GWD-02 com ambiente isolado e contas sintéticas. Propor fornecedor e fluxo de sessão antes de criar recursos externos. O modelo de organização e propriedade está em CONTRATOS.md.
3. Separar mudanças de interface, persistência e integrações. Atualizar este ficheiro em cada entrega com revisão, rotas, estado, testes reais, riscos, decisões, reversão e próxima ação. Não marcar uma funcionalidade como operacional apenas porque a interface existe.
