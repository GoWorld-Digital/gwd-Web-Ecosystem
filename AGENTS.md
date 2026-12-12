# Website contributor instructions
Build only the commercial agency website. Use approved brand assets and verified claims. GWD Design is the visual production tool. No legacy organizational content, client data, secrets, fake testimonials or unauthorized tracking. No live contact form, deployment or DNS change without approval. Test mobile, keyboard, accessibility, performance and privacy before release.

Canonical production tool: https://github.com/GoWorld-Digital/GWD-Design.


## Continuidade de engenharia

- Começar por README.md, docs/ESTADO.md, docs/PLANO.md, docs/CONTRATOS.md e docs/OPERACAO.md. O brief original é histórico. Confirmar branch, últimas alterações, issues e conflitos antes de escrever.
- Trabalhar apenas no âmbito pedido. Não confundir /area com uma sessão autenticada, o catálogo com checkout ou o guia local com um agente ligado. Não inventar integrações, preços, resultados ou provas.
- Preservar o catálogo central em lib/catalog.ts, a ordem dos scripts e a distinção entre servidor e navegador. Nunca colocar informação reservada em public/ ou em NEXT_PUBLIC_*.
- Para alterações funcionais correr build, tipos e teste de navegador em produção local. Cobrir novos fluxos e erros. Registar qualquer teste não executado.
- Entregar commits pequenos. Atualizar docs/ESTADO.md em cada missão com estado, prova, riscos, dependências e próxima ação. Atualizar contratos quando mudar o comportamento. Não subscrever serviços, publicar, enviar comunicações ou processar dinheiro por iniciativa própria.
