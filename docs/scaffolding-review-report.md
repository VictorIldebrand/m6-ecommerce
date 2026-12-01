# Relatório de revisão — Scaffolding do e-commerce M6

## Resumo

- Findings confirmados: 3 (0 críticos, 0 altos, 1 médio, 2 baixos).
- Conformidade geral com a especificação: alta, após as correções descritas.
- Avaliação de segurança: riscos menores nos contextos de build; nenhuma credencial real foi identificada.
- Escopo revisto: `docs/scaffolding-specification.md`, `docs/scaffolding-blueprint.md`, `AGENTS.md`, código, testes, manifests, Dockerfiles, Compose, Nginx e documentação.

## Findings e correções

### [MÉDIO] Variáveis PostgreSQL podiam divergir da URL do Prisma

**Eixo:** Conformidade / Configuração  
**Localização:** `docker-compose.yml`, `README.md`, `.env.example`  
**Problema:** Quando alguém personalizava `POSTGRES_DB`, `POSTGRES_USER` ou `POSTGRES_PASSWORD` sem também ajustar `DATABASE_URL`, o banco e o Prisma podiam usar valores diferentes e a API não iniciaria. O Compose também usava uma URL fixa como fallback em vez de derivá-la dos valores `POSTGRES_*`.  
**Correção:** O fallback de `DATABASE_URL` agora é composto a partir dos valores `POSTGRES_*`; a documentação explica que a variável explícita em `.env` deve ser mantida alinhada. O exemplo continua restrito a credenciais locais fictícias.

### [BAIXO] Contextos Docker não ignoravam todas as variantes de ambiente e build

**Eixo:** Segurança / Conformidade  
**Localização:** `backend/.dockerignore`, `frontend/.dockerignore`, `e2e/.dockerignore`  
**Problema:** Os arquivos ignoravam apenas `.env`, não outras variantes como `.env.local`; os contextos backend e E2E também não excluíam `dist` e `build`. Isso divergia da lista de exclusões especificada e podia enviar arquivos desnecessários ao daemon durante o build.  
**Correção:** Os três contextos agora ignoram padrões `.env*`, e backend/E2E também ignoram diretórios `dist` e `build`.

### [BAIXO] Artefatos Playwright podiam reprovar a checagem Prettier

**Eixo:** Ferramentas de qualidade  
**Localização:** `backend/.prettierignore`, `frontend/.prettierignore`, `e2e/.prettierignore`  
**Problema:** A checagem `prettier --check .` inclui arquivos gerados pelos testes. Depois de uma execução Playwright, `test-results/.last-run.json` era reportado como fora do formato e fazia a checagem falhar.  
**Correção:** Adicionados arquivos `.prettierignore` para excluir dependências, saídas de build/teste, relatórios e logs nos pacotes correspondentes.

## O que está correto

- Pacotes independentes em backend, frontend e E2E, com manifests e lockfiles próprios; sem npm workspaces.
- Node fixado em `24.22.1`; tags explícitas para PostgreSQL, Nginx e Playwright, com Playwright npm/imagem em `1.55.0`.
- Banco não publica a porta 5432; usa volume nomeado e healthcheck. `down`/`test-end` preservam o volume e `clean-data` é a única operação configurada para removê-lo.
- Backend executa como usuário não-root; rotas e camadas seguem Route → Controller → Service → Repository → Prisma. A API é somente leitura.
- Modelo e migração incluem preço decimal com restrição de não negatividade e estoque inteiro não negativo; a ordenação é crescente por ID e a API serializa preço como texto.
- Healthcheck verifica a conexão PostgreSQL e erros retornam mensagens seguras sem stack trace. Seed só insere quando a tabela está vazia.
- Frontend usa URL relativa `/api`, separa API/domínio/view e implementa carregando, lista, vazio e erro.
- Testes cobrem regras de domínio, seed, API/integração e estados de interface; fixtures de backend são identificáveis e limpas em teardown.
- `.gitignore` ignora `.env` e variantes, preservando apenas `.env.example`; não foram encontrados segredos reais na inspeção dos arquivos de configuração.

## Validação executada

- Backend: `npm run lint` passou; `npm run format:check` passou; `npm run test:unit` passou (3 arquivos, 15 testes).
- Frontend: `npm run lint` passou; `npm run format:check` passou; `npm test` passou (2 arquivos, 6 testes).
- E2E: `npm run lint` e `npm run format:check` passaram. `npm test` local falhou nos 5 cenários: os testes de rede não resolveram `frontend` porque esse hostname só existe na rede Compose; os testes de navegador não encontraram o Chromium local. Isso não valida o resultado dentro do runner container.
- Compose: `docker compose config --format json` foi aceito e o fallback de `DATABASE_URL` foi conferido contra os defaults sem imprimir credenciais.
- Validação integrada em containers não executada: o daemon Docker Desktop não estava ativo (pipe `dockerDesktopLinuxEngine` indisponível). Portanto, `npm test` raiz, migração/seed em PostgreSQL e E2E via Nginx permanecem sem validação observada.
- Auditoria online de vulnerabilidades de dependências não foi executada; este ambiente não forneceu evidência de consulta ao registry. Não se declara ausência de CVEs.

## Próximos passos

1. Iniciar Docker Desktop e executar `npm test` na raiz para validar os runners e o fluxo integrado.
2. Executar `npm audit` em backend, frontend e E2E em ambiente com acesso ao registry e avaliar eventuais advisories antes de atualizar versões.

