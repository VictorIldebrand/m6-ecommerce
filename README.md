# E-commerce didático — Módulo 6

Aplicação de catálogo somente leitura para demonstrar o caminho navegador → Nginx → Express → Prisma → PostgreSQL. A API expõe a lista de produtos e o estado do banco; o frontend apresenta disponibilidade e preço em reais.

## Pré-requisitos

- Docker Desktop com Docker Compose v2.
- Node.js **24.22.1** (também fixado em `.nvmrc` e `.node-version`) e npm 11 ou compatível para executar os comandos npm da raiz.
- GNU Make é opcional; no Windows, use os comandos npm equivalentes.

## Iniciar localmente

Na raiz do repositório, execute:

```sh
npm run up
```

O `.env` é opcional: o Compose também funciona com valores padrão locais. Se quiser personalizar as variáveis, copie `.env.example` para `.env` (`cp .env.example .env` em shells POSIX ou `Copy-Item .env.example .env` no PowerShell). A primeira inicialização constrói as imagens, instala no backend as dependências listadas no lockfile com `npm ci`, aguarda o PostgreSQL, aplica a migração, executa o seed se a tabela estiver vazia e inicia a API e o Nginx. `npm test` constrói os runners e usa o `npm ci` dos lockfiles de backend, frontend e E2E.

- Loja: <http://localhost:8080>
- API: <http://localhost:3000/api/products>
- Saúde da API e do banco: <http://localhost:3000/health> ou <http://localhost:8080/health>

O PostgreSQL fica somente na rede do Compose e usa o volume nomeado `postgres_data`.

## Comandos úteis

| Make              | npm                  | Ação                                                                                                   |
| ----------------- | -------------------- | ------------------------------------------------------------------------------------------------------ |
| `make up`         | `npm run up`         | Constrói e inicia PostgreSQL, backend e frontend. Migração e seed ocorrem na inicialização do backend. |
| `make down`       | `npm run down`       | Para a stack e preserva os dados.                                                                      |
| `make logs`       | `npm run logs`       | Acompanha os logs dos serviços.                                                                        |
| `make test`       | `npm test`           | Executa Vitest, Supertest e Playwright em runners temporários; mantém a stack principal ativa.         |
| `make test-end`   | `npm run test-end`   | Para a stack e preserva os dados.                                                                      |
| `make migrate`    | `npm run migrate`    | Aplica migrações pendentes no backend em execução.                                                     |
| `make seed`       | `npm run seed`       | Executa novamente o seed idempotente.                                                                  |
| `make clean-data` | `npm run clean-data` | **Destrutivo:** remove o volume PostgreSQL e apaga os dados locais.                                    |

Para instalar dependências localmente e rodar checagens sem containers, execute `npm ci` nas pastas `backend/`, `frontend/` e `e2e/`. Cada pacote disponibiliza `npm run lint` e `npm run format:check`; backend e frontend possuem seus próprios comandos de testes. Os testes de integração/API requerem PostgreSQL configurado em `DATABASE_URL`.

## Variáveis de ambiente

Copie `.env.example` para `.env` para personalizar o ambiente local. As variáveis são:

- `POSTGRES_DB`, `POSTGRES_USER` e `POSTGRES_PASSWORD`: banco e usuário locais do PostgreSQL. Se alterar esses valores no `.env`, atualize também `DATABASE_URL` para manter as credenciais e o nome do banco alinhados.
- `DATABASE_URL`: conexão Prisma; no Compose, o host é `db`. Quando omitida do ambiente, o Compose a monta a partir dos valores `POSTGRES_*` configurados.
- `API_PORT`: porta publicada da API, padrão `3000`.
- `NODE_ENV`: ambiente do backend, padrão `development`.
- `FRONTEND_PORT`: porta publicada pelo Nginx, padrão `8080`.

Os valores de exemplo servem apenas para desenvolvimento local. Não use esses padrões em produção. `.env` é ignorado pelo Git; `.env.example` não contém credenciais reais.

## Arquitetura e contrato

- Backend: Route → Controller → Service → Repository → Prisma/PostgreSQL. O controller não consulta o Prisma; `app.js` monta Express e `server.js` inicia o listener.
- Frontend: Presentation → Domain → API. As views não chamam `fetch()` diretamente.
- `GET /api/products` retorna `{ "products": [...] }` em ordem crescente de ID; o preço é texto decimal com duas casas.
- `GET /health` retorna 200 quando o PostgreSQL responde e 503 quando a verificação falha.
- O seed contém 12 produtos fictícios e só insere quando a tabela está vazia.

O Compose e as imagens são destinados ao desenvolvimento didático local. Deploy exige decisões específicas sobre segredos, TLS, limites de recursos, reinícios e operação.
