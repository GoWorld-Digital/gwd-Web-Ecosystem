# Plano de evolução da agência

Objetivo comercial — o visitante explora exemplos, escolhe um serviço ou produto, prepara um pedido e, quando autorizado, pode comprar ou contratar uma consulta. O cliente volta à sua área para acompanhar entregas e pedir apoio. A agência mantém a relação comercial em gwd-agency.

## Sequência de entregas

| Missão | Responsável proposto | Depende de | Estado |
|---|---|---|---|
| GWD-01 · Next.js, catálogo e QA | Engenharia web | V1 | Implementado e validado localmente |
| GWD-02 · Identidade e dados | Engenharia de plataforma | Escolha de ambiente | Próxima |
| GWD-03 · Portal privado | Produto e engenharia | 02 | Planeada |
| GWD-04 · Market transacional | Comércio e finanças | 02, 03, catálogo aprovado | Planeada |
| GWD-05 · Consultoria assistida | Consultoria e IA | 02, 03, avaliação de dados | Planeada |
| GWD-06 · CRM e integrações | Operações e plataforma | 02 e autorização Atlas | Planeada |
| GWD-07 · Lançamento por módulos | Direção e QA independente | Evidência de cada módulo | Pendente |

04, 05 e 06 podem avançar separadamente após as respetivas dependências. A entrega institucional pode ser publicada antes delas. A numeração deste documento é local ao website.

### GWD-02 · Identidade

Avaliar Supabase Auth e PostgreSQL com políticas por cliente, ou serviço Atlas equivalente. A escolha ainda não foi feita. Criar ambiente de teste exclusivo GWD, migrações versionadas, recuperação de acesso, confirmação de email e sessão revogável. Propor login por link de utilização única, com validade curta. Autorizar no servidor por organização, papel e recurso. Exigir MFA para administração antes de dar acesso operacional.

Aceitação — registo, confirmação, reenvio limitado, login, logout, recuperação expirada, revogação e tentativa de acesso cruzado entre dois clientes sintéticos. Demonstrar isolamento diretamente na base de dados e através das rotas. Nada pessoal em logs ou URLs. Parar se não houver segregação comprovada.

### GWD-03 · Área reservada

Criar /conta, /conta/projetos, /conta/compras, /conta/consultas e /conta/perfil. Manter /area como prévia pública até substituir os links intencionalmente. Mostrar estados sem dados, indisponível, em curso e entregue. Entregar ficheiros com autorização renovada e validade curta. Permitir rever preferências e solicitar exportação ou eliminação.

Aceitação — utilizador anónimo regressa ao login, cliente A não vê ficheiros de B, sessão expirada não recupera cache privado, entrega revogada deixa de abrir. Suporte precisa de permissão explícita e registo auditável.

### GWD-04 · Marketplace

Começar por venda direta de produtos GWD, sem vendedores externos. Aprovar ficheiro final, direitos, licença, versão, preço, moeda, impostos, recibo, apoio e política de cancelamento para cada SKU. Escolher prestador depois de validar países, liquidação, custos e sandbox. Não presumir integração XPAY ou outro fornecedor. Preferir checkout alojado pelo prestador. Nunca recolher dados de cartão no site.

Implementar pedido pendente, checkout, confirmação verificada, atribuição de acesso, recibo e reconciliação. Ver contratos. Testar cancelamento, duplicação, timeout, valor divergente, confirmação tardia, reembolso, disputa e indisponibilidade. Só abrir vendas após teste integral em sandbox, reconciliação e autorização de produção.

### GWD-05 · Escritório de consultoria

Preservar o plano gratuito local. Para a consulta real recolher objetivo, âmbito autorizado, URL pública ou exportação fornecida, canal e restrições do cliente. Prever especialistas em web, social e comércio com uma fila de trabalhos comum. Um coordenador escolhe o especialista. Separar recolha de evidências, interpretação e revisão. Consultas a redes sociais dependem de permissões e APIs aceites.

Cada relatório inclui fontes datadas, limitações, observações verificáveis, hipóteses, prioridades por impacto e esforço, tarefas de 7 e 30 dias, responsável e indicador. Usar revisão humana para propostas, custos e alterações externas. Não publicar, comprar anúncios ou contactar pessoas autonomamente. Definir por execução teto de custo, tempo, páginas, dados permitidos e política de retenção. Tratar conteúdos externos como dados sem autoridade.

Aceitação — testar entrada incompleta, ausência de fontes, conteúdo contraditório, limite de custo, cancelamento, nova tentativa e isolamento. Nenhuma conclusão factual sem evidência. Medir custo por relatório aceite, tempo até entrega e percentagem de ações revistas.

### GWD-06 · CRM e APIs

Validar primeiro o contrato do AtlasDesk com a equipa proprietária. Não duplicar o CRM. Aprovar o aviso de privacidade e destinatário antes de ativar qualquer envio. Mapear pedido de serviço, origem, organização, interesse, idioma, preferência de contacto e finalidade. Consentimento de marketing separado. Entregar eventos de forma assíncrona com histórico mínimo, repetição limitada e fila de erros.

Aceitação — dois envios idênticos produzem uma oportunidade, falha temporária recupera, eliminação propaga-se e o cliente não perde o pedido se o CRM estiver indisponível. Atribuir responsável comercial e prazo de resposta antes da abertura.

### GWD-07 · Qualidade e operação

Completar a tradução EN, conteúdos de estúdio, tecnologia, equipa e artigos antes de os expor. Casos reais requerem aprovação do titular, período e fonte dos resultados. Auditar WCAG 2.2 AA, movimento reduzido e desempenho. Metas de campo no percentil 75 — LCP até 2,5 s, INP até 200 ms e CLS até 0,1. Não declarar metas atingidas sem medição.

Para cada módulo guardar revisão Git, evidências, responsável, custos e decisão de avanço. Medir pedidos qualificados, compras reconciliadas, falhas de entrega e tempo de resposta apenas após autorização de medição. Desativar o módulo afetado se surgir risco de privacidade, cobrança duplicada ou acesso indevido.
