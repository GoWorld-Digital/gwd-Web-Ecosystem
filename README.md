# GoWorld.Digital · Website e plataforma de clientes

**V2.0.0 · base técnica** · Next.js 16, React 19, TypeScript estrito, Node 24 e npm. O catálogo é público e os planos são gerados no navegador. Não há contas, vendas, análise com IA ou sincronização CRM em produção neste código.

[Estado e próxima missão](docs/ESTADO.md) · [Plano de produto e engenharia](docs/PLANO.md) · [Contratos de dados e APIs](docs/CONTRATOS.md) · [Operação e publicação](docs/OPERACAO.md) · [Instruções para agentes](AGENTS.md)

**Aprende. Cria. Vende. Cresce.** · **Learn. Create. Sell. Grow.**

[Prévia da página em Chromium](docs/site-pt.webp) · [Fronteiras das marcas](docs/MARCAS.md)

A agência apresenta o trabalho e prepara propostas em /projeto. A comunidade e a formação ficam no AtlasClub. O briefing pode ser descarregado sem conta. Para disponibilizar o link de email, definir GWD_CONTACT_EMAIL com um endereço comercial público validado. Nunca usar uma credencial neste campo.

## Começar em cinco minutos

1. Usar Node 24 e executar `npm ci` na raiz.
2. Executar `npm run dev` e abrir http://localhost:3000.
3. Para validar a versão de produção, parar o servidor de desenvolvimento, executar `npm run build`, depois `npm run typecheck` e `npm start`. Noutro terminal correr `npm test`. Ver os requisitos do navegador no guia de operação.

A versão atual não exige chaves, base de dados ou serviços pagos. O repositório não inclui ficheiros de ambiente.

## O que existe

| Caminho | O que verificar | Fonte |
|---|---|---|
| / | Órbita com seis imagens, showreel, serviços, biblioteca, plano local, comércio | app/page.tsx e public/*.js |
| /servicos/[slug] | Seis serviços com ligação direta ao briefing | lib/services.ts |
| /privacidade | Tratamento local e email opcional | app/privacidade/page.tsx |
| /projeto | Briefing local em PT ou EN, com email opcional | app/projeto/brief.tsx |
| /market | Três produtos em preparação | lib/catalog.ts |
| /consultoria | Seleção de área e encaminhamento para o guia | app/consultoria/page.tsx |
| /area | Demonstração pública com produto selecionado por ID | app/area/page.tsx |
| /en.html | Apresentação curta em inglês | public/en.html |
| /api/v1/catalog | GET de produtos, sem preços nem checkout | app/api/v1/catalog/route.ts |
| /api/v1/health | GET do estado do processo web | app/api/v1/health/route.ts |

**Próxima entrega recomendada** — autenticação e isolamento de clientes em desenvolvimento. Criar uma rota privada distinta de /area e provar que duas contas nunca conseguem ler os dados uma da outra. Ver GWD-02 no plano.

## Publicação

Na conta Vercel GoWorld-Digital, escolher **Next.js**, raiz `./`, Node 24, comandos e saída automáticos. O preset Other só corresponde à [V1 estática](https://github.com/GoWorld-Digital/gwd-Web-Ecosystem/tree/61aaaa0216ca9df1cef9b740480e20fb00c09589). A publicação da V2 requer runtime de servidor. Não servir a raiz com um servidor de ficheiros. Confirmar elegibilidade da conta e obter uma prévia antes de mudar o domínio.

O [brief original](docs/WEBSITE-BRIEF.md) explica a visão. [gwd-agency](https://github.com/GoWorld-Digital/gwd-agency) mantém ofertas, operações e governação. [GWD-Design](https://github.com/GoWorld-Digital/GWD-Design) é a referência de produção criativa. Materiais visuais gerados para estudos internos não representam clientes ou resultados.
