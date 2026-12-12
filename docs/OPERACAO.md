# Operação e testes

## Reprodução

Node 24 e npm. Executar a partir da raiz com o lockfile versionado.

```sh
npm ci
npm run build
npm run typecheck
npm start
```

Num segundo terminal executar `npm test`. O endereço padrão é http://127.0.0.1:3000. Para outro servidor local, usar `BASE_URL=http://127.0.0.1:3333 npm test` em shell POSIX ou definir `$env:BASE_URL='http://127.0.0.1:3333'` no PowerShell. Em Linux o teste usa Chromium empacotado para ambiente isolado. Em Windows e macOS instalar o navegador de teste com `npx playwright install chromium`. Não executar contra sites desconhecidos. O teste usa o navegador de produção local e dados sintéticos.

O teste percorre cinco larguras, valida a galeria, teclado, reel, biblioteca, navegação entre páginas, download do plano, versão inglesa e contratos GET. Não substitui revisão humana independente. O modo reduzido é testado nas larguras inferiores a 1440. Para modificar o visual, verificar também foco, contraste, pausa, gestos, ausência de JavaScript, zoom e imagem alternativa.

## Configuração Vercel

1. Selecionar a equipa GoWorld-Digital e confirmar acesso ao GitHub privado da organização, condições de utilização comercial e orçamento. Não alterar o repositório para público.
2. Importar GoWorld-Digital/gwd-Web-Ecosystem a partir da raiz. Escolher Next.js, Node 24, branch main e configurações automáticas. Remover overrides vazios herdados do preset Other. Não definir diretório estático. O comando npm run build chama next build --webpack. Nenhuma variável de negócio é necessária.
3. Criar prévia privada autorizada. Registar SHA, URL, data e responsável. Confirmar HTTP 200 em /, /en.html, /market, /consultoria, /area, /api/v1/health e /api/v1/catalog. Confirmar que /README.md e /docs/ESTADO.md não são públicos.
4. Verificar seis WebP no carrossel, funcionamento PT/EN, ausência de dados pessoais nos pedidos e navegação em dispositivo real. Registar aprovação independente e limites conhecidos.
5. Apenas com aprovação de troca, confirmar domínio e proprietário anterior, guardar atribuição e DNS atuais e ligar goworld.digital ao projeto aprovado. Usar os registos exatos apresentados na consola para esse projeto. Não remover outros domínios, alterar servidores de nomes ou modificar MX, SPF, DKIM, DMARC ou app.goworld.digital. Verificar TLS, redirecionamentos, cache e rotas em nova sessão.

## Reversão

Se a prévia falhar, manter a produção anterior. Se houver regressão após troca, promover a última implantação validada ou restaurar a atribuição anterior do domínio e os registos efetivamente modificados. Confirmar a resposta externa e preservar evidências sem segredos. Para recuperar a V1, abrir uma branch a partir de 61aaaa0216ca9df1cef9b740480e20fb00c09589 e usar configuração estática Other separada. Não fazer force push.

Antes de introduzir persistência, acrescentar plano de cópia e restauro testado, compatibilidade entre versões e migrações reversíveis. Reverter código nunca deve apagar transações ou reativar encomendas.
