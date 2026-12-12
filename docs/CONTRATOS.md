# Arquitetura e contratos

## Implementado

O App Router entrega HTML renderizado no servidor. A página inicial usa app/experience.tsx para carregar studio.js antes de ascii.js e biblioteca.js, que dependem dos seletores e funções do primeiro. Os três scripts atuam no DOM da página inicial. Não converter a navegação entre páginas em transições de cliente sem migrar os efeitos para componentes com limpeza de eventos, temporizadores e WebGL. Manter o teste de regresso à página.

O navegador lê recursos de public/. Apenas ficheiros públicos pertencem a esta pasta. O planeador não envia o nome do projeto. O parâmetro area usa 0 para web, 1 para social e 2 para comércio. O parâmetro produto é apenas uma referência a um item público.

| Método | Rota | Resultado |
|---|---|---|
| GET | /api/v1/health | HTTP 200 com status ok, scope web e version 2.0.0. Sem verificação de serviços externos |
| GET | /api/v1/catalog | HTTP 200 com items. Cada objeto contém id, name, description, image e status coming_soon |
| POST | /api/v1/catalog | HTTP 405. O catálogo é definido em lib/catalog.ts |

## Proposta de persistência para GWD-02 e seguintes

Nenhuma destas tabelas existe na V2. Os nomes são propostas de desenho, não contratos impostos aos serviços Atlas.

| Entidade | Chaves, regra e dono |
|---|---|
| organizations, memberships | organização, identidade externa, papel, estado. Par organização e utilizador único. Administração separada de suporte |
| projects, files | organização, projeto, chave privada, versão, classificação, prazo. Validar vínculo em cada pedido |
| products, prices | SKU, versão imutável, moeda e unidades monetárias mínimas inteiras. Catálogo sob responsabilidade comercial |
| orders, order_items | organização, comprador, referência, totais, estado, versão e preço capturados no pedido |
| payment_events, entitlements | par prestador e evento único. Acesso único por linha e versão. Incluir estado e motivo de revogação |
| consultations, reports | organização, autor, âmbito, estado, orçamento, evidências, versão, aprovação e validade |
| consents, outbox, audit | finalidade, revisão do aviso, evento, referência externa e marcador temporal. Não copiar conversas ou segredos para logs |

Resolver a identidade no servidor antes de determinar a organização ativa. Verificar pertença e autorização da ação em cada consulta. Aplicar isolamento também em ficheiros, filas, cache, exportações e tarefas administrativas. Manter credenciais privadas apenas no servidor. Separar desenvolvimento, prévia e produção.

## Interfaces futuras, ainda indisponíveis

| Rota proposta | Entrada e resultado esperado |
|---|---|
| GET /api/v1/me | sessão verificada para perfil e permissões mínimas |
| POST /api/v1/orders | SKU e quantidade. Servidor calcula total e devolve referência do pedido e URL de checkout |
| POST /api/v1/webhooks/payments | corpo original e assinatura do fornecedor. Persistir evento antes de confirmar receção |
| GET /api/v1/orders/{id} | estado e acessos do titular |
| POST /api/v1/consultations | objetivo, canal e âmbito autorizado. Devolver 202 e identificador da tarefa |
| GET /api/v1/consultations/{id} | estado, evidências permitidas e relatório aprovado |
| POST /api/v1/enquiries | pedido validado e opção de contacto. Devolver recibo sem depender da entrega imediata ao CRM |

Para escritas repetíveis usar chave de idempotência vinculada à identidade, operação e conteúdo. Mesmo pedido devolve o mesmo resultado. Conteúdo diferente com a mesma chave gera conflito. Validar esquema, origem e limites. Erros devolvem código estável e identificador de correlação sem informações internas. Não armazenar respostas privadas em cache partilhada.

**Pagamento** — criar pedido pendente antes do checkout. O retorno do navegador só mostra o estado. Validar assinatura, referência, beneficiário, moeda e montante antes de marcar como pago. Registar evento, transição e direito de acesso atomicamente. Notificação posterior via outbox. Eventos atrasados não podem reabrir acesso revogado. Tratar divergências por revisão, sem entrega automática.

**Consulta** — recebida → validada → em análise → revisão → entregue. Permitir cancelamento e falha explícitos. A repetição respeita o orçamento já gasto. Recolha apenas de destinos públicos permitidos, com limites de redirecionamento, tempo e tamanho. Separar os documentos externos das instruções dos agentes.

**CRM** — gravar pedido e evento na mesma transação. O adaptador regista o identificador externo e evita duplicados. Após tentativas limitadas, reprocessar com autorização e o mesmo ID. A retirada de consentimento deve ser respeitada também na repetição.

## Serviços públicos

A ordem de lib/services.ts corresponde aos códigos de serviço 0 a 5 do briefing. Os códigos 6 e 7 ficam reservados para diagnóstico e modernização. Em /servicos/[slug] apenas os seis caminhos gerados são válidos. O briefing continua local e o endereço GWD_CONTACT_EMAIL, se definido, é público.
