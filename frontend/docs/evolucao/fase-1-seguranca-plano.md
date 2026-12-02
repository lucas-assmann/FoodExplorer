# Fase 1 (segurança): plano de implementação

> **Modo de execução:** o Claude implementa as tarefas na sessão, e o proprietário acompanha pelo VS Code. Ao fim de cada tarefa, o Claude mostra o diff, explica cada mudança, roda a verificação e só faz o commit depois do OK. Os passos usam caixas de seleção (`- [ ]`).

**Objetivo:** fechar as falhas de segurança listadas na Fase 1 do `roteiro.md` sem trocar a stack.

**Arquitetura:** o back passa a ler a configuração de um único módulo (`src/configs/env.js`), que carrega o `.env` e recusa subir sem `AUTH_SECRET`. A validação é feita com funções pequenas e próprias, chamadas no início de cada controller, sem biblioteca nova. O banco e os uploads saem do Git, e um seed recria um banco de demonstração limpo. No front, o `AuthProvider` guarda só o necessário e encerra a sessão quando a API responde 401.

**Stack:** Node 24, Express 4, Knex 3, SQLite (`sqlite3`), Multer 2, `jsonwebtoken` e `bcryptjs` no back. React 19, Axios e Vite 6 no front.

**Spec:** `docs/evolucao/roteiro.md`, seção "Fase 1: segurança".

## Restrições globais
- A stack não muda. A única dependência nova é o `dotenv`, anotada no registro da fase.
- O trabalho acontece na branch `reformulacao`, com um commit por tarefa e sem push.
- As mensagens de erro da API ficam em português, no formato que já existe: `{ status: "error", message }`.
- O `.env` e o banco nunca são commitados. Este plano não registra senhas nem segredos.
- Os testes automatizados ficam para a Fase 5. Nesta fase, a verificação é feita com `curl` contra a API rodando localmente.

## Pontos de atenção na revisão
Situações que nenhuma verificação acima cobre por completo:
1. **Login errado depois do interceptor:** o login com senha errada também responde 401. O interceptor não pode tratar isso como sessão expirada (Tarefa 6).
2. **Sessões antigas no navegador:** o `localStorage` ainda guarda o usuário completo, com hash, e um token assinado com `'default'`. Ao abrir o app, esses dados precisam ser descartados sem erro na tela (Tarefa 6).
3. **Upload recusado deixando arquivo órfão:** se a validação falhar depois que o Multer gravou a imagem, o arquivo precisa ser apagado de `tmp/` (Tarefa 3).
4. **E-mails com maiúsculas:** o banco antigo tem e-mails como `Lucas@email.com`. A validação só remove espaços e não muda maiúsculas e minúsculas, para não quebrar logins existentes (Tarefa 3).
5. **Banco novo do zero:** a migration de `dishes` referencia `category`, que é criada depois. No SQLite isso funciona, mas é preciso confirmar com o `migrate` num banco vazio (Tarefa 5).

---

## Back-end (`D:\Projetos\FoodExplorer-Back-end`)

### Tarefa 1: configuração por ambiente (`dotenv`, `AUTH_SECRET`, porta e CORS)

**Arquivos:**
- Criar: `src/configs/env.js`
- Modificar: `src/configs/auth.js`, `src/server.js`, `.env.example`, `package.json` (o `dotenv` entra em `dependencies`)
- Local, fora do Git: `.env`

**Interfaces:**
- Produz: `require("./configs/env")` devolve `{ PORT: number, AUTH_SECRET: string, CORS_ORIGINS: string[] }`.

- [ ] **Passo 1:** `npm install dotenv`.
- [ ] **Passo 2:** criar `src/configs/env.js`. Ele faz `require("dotenv").config()` e lê:
  - `AUTH_SECRET`: obrigatório, com no mínimo 32 caracteres. Se faltar ou for curto, lança `Error` com a mensagem "AUTH_SECRET ausente ou curto demais (mínimo de 32 caracteres). Veja o .env.example.".
  - `PORT`: número, com padrão `3000`.
  - `CORS_ORIGINS`: lista separada por vírgulas, com padrão `http://localhost:5173`.
- [ ] **Passo 3:** em `auth.js`, usar `env.AUTH_SECRET` (sai o `|| 'default'`). Em `server.js`, carregar `env` antes de tudo e usar `env.PORT` e `env.CORS_ORIGINS`.
- [ ] **Passo 4:** em `.env.example`, listar `AUTH_SECRET=`, `PORT=3000`, `CORS_ORIGINS=http://localhost:5173`, `DEMO_ADMIN_EMAIL=` e `DEMO_ADMIN_PASSWORD=`, com um comentário mostrando como gerar o segredo: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
- [ ] **Passo 5 (verificar):** sem `.env`, `node src/server.js` encerra com a mensagem do passo 2. Com o `.env` criado, a API sobe na porta 3000.
- [ ] **Passo 6 (verificar):** um token assinado com `'default'` é recusado:
  ```bash
  TOKEN=$(node -e "console.log(require('jsonwebtoken').sign({role:'admin'},'default',{subject:'1'}))")
  curl -s -H "Authorization: Bearer $TOKEN" localhost:3000/dishes
  ```
  Esperado: `401` e `"Invalid JWT token"`. Antes da mudança, o mesmo comando listava os pratos.
- [ ] **Passo 7:** mostrar o diff, aguardar o OK e fazer o commit `feat(seguranca): carregar .env e exigir AUTH_SECRET`.

### Tarefa 2: respostas de autenticação (login sem hash e 403 para falta de permissão)

**Arquivos:**
- Modificar: `src/controllers/SessionsUserController.js`, `src/middlewares/verifyUserAuthorization.js`

**Interfaces:**
- Produz: `POST /sessions` responde `{ user: { id, name, role }, token }`. A Tarefa 6 depende desse formato.
- Produz: falta de papel (role) responde `403`, e não `401`. O interceptor da Tarefa 6 depende disso, porque só faz logout no 401. Esse item foi antecipado da Fase 2 por esse motivo.

- [ ] **Passo 1:** montar a resposta do login só com `id`, `name` e `role`.
- [ ] **Passo 2:** em `verifyUserAuthorization`, trocar para `new AppError("Acesso negado.", 403)`.
- [ ] **Passo 3 (verificar):** `curl -s -X POST localhost:3000/sessions -H "Content-Type: application/json" -d '{"email":"...","password":"..."}'` responde sem o campo `password`. Um token de usuário comum em `DELETE /dishes/1` responde `403`.
- [ ] **Passo 4:** mostrar o diff, aguardar o OK e fazer o commit `fix(seguranca): login nao devolve hash e falta de permissao responde 403`.

### Tarefa 3: validação de entradas

**Arquivos:**
- Criar: `src/utils/validation.js`
- Modificar: `src/controllers/UsersController.js`, `SessionsUserController.js`, `DishesController.js`, `DishesPhotoController.js`, `src/server.js` (tratador de erros)

**Interfaces:** `src/utils/validation.js` exporta funções que devolvem o valor limpo ou lançam `AppError(mensagem, 400)`:
- `requireString(value, label, { min, max })` → `string`: remove espaços das pontas e confere o tamanho.
- `optionalString(value, label, { max })` → `string | null`
- `requireEmail(value)` → `string`: remove espaços, confere o formato com `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` e o máximo de 254 caracteres. Não muda maiúsculas e minúsculas.
- `requireNumber(value, label, { min, max })` → `number`: aceita número ou texto numérico com ponto.
- `requireId(value, label)` → `number`: inteiro positivo.
- `requireStringArray(value, label, { minItems, maxItems, maxLength })` → `string[]`: um texto solto vira lista de um item. Remove espaços, descarta itens vazios e remove repetidos.

**Regras (valores fixos):**

| Rota | Campo | Regra |
|---|---|---|
| `POST /users` | name | 2 a 60 caracteres |
| | email | formato de e-mail |
| | password | 6 a 72 caracteres (72 é o limite do bcrypt) |
| `POST /sessions` | email, password | obrigatórios. O formato não é conferido, e qualquer erro de login continua 401 genérico |
| `POST /dishes` e `PUT /dishes/:id` | name | 2 a 60 caracteres |
| | description | opcional, até 300 caracteres |
| | price | de 0,01 a 9999,99 |
| | category_id | id existente na tabela `category`; senão, "Categoria inválida." |
| | ingredients | de 1 a 20 itens, cada um com até 40 caracteres |
| `POST /dishes` | foto | obrigatória: "Envie a foto do prato." |
| `GET`, `PUT` e `DELETE /dishes/:id`, `PATCH /dishes/photo/:id` | id | inteiro positivo |
| `GET /dishes?search=` | search | opcional, até 60 caracteres |

- [ ] **Passo 1:** escrever `validation.js` com as seis funções.
- [ ] **Passo 2:** chamar as funções no início de cada controller, antes de qualquer acesso ao banco, e usar só os valores devolvidos por elas.
- [ ] **Passo 3:** no tratador de erros do `server.js`, se `request.file` existir, apagar `request.file.path`. Uma falha ao apagar é ignorada.
- [ ] **Passo 4 (verificar com `curl`):**
  - cadastro com e-mail `abc` → 400 "E-mail inválido.";
  - senha `123` → 400;
  - prato com `category_id: 99` → 400 "Categoria inválida.";
  - `GET /dishes/abc` → 400;
  - criação de prato sem foto → 400, sem arquivo novo em `tmp/`;
  - cadastro válido → 201.
- [ ] **Passo 5:** mostrar o diff, aguardar o OK e fazer o commit `feat(seguranca): validar corpo e parametros das rotas`.

### Tarefa 4: upload restrito a imagens

**Arquivos:**
- Modificar: `src/configs/upload.js`, `src/server.js` (tratador de erros)

- [ ] **Passo 1:** no `MULTER`, incluir:
  - `fileFilter` aceitando só `image/jpeg`, `image/png` e `image/webp`. Os outros tipos recebem `new AppError("Envie uma imagem JPG, PNG ou WEBP.", 400)`.
  - `limits: { fileSize: 2 * 1024 * 1024, files: 1 }`.
  - Nome do arquivo `<hash>.<extensão do tipo>`. O nome original deixa de entrar no arquivo, o que evita espaços, acentos e caminhos estranhos, como o arquivo "Imagem do WhatsApp..." que existe hoje.
- [ ] **Passo 2:** no tratador de erros, converter `multer.MulterError` em 400:
  - `LIMIT_FILE_SIZE` → "A imagem deve ter no máximo 2 MB.";
  - outros códigos → "Upload inválido.".
- [ ] **Passo 3 (verificar):** enviar um `.txt` → 400. Enviar uma imagem de 3 MB → 400. Enviar um PNG pequeno → aceito, com um nome sem espaços.
- [ ] **Passo 4:** mostrar o diff, aguardar o OK e fazer o commit `feat(seguranca): aceitar so imagens de ate 2 MB no upload`.

### Tarefa 5: banco e uploads fora do Git, seed e dependências

**Arquivos:**
- Modificar: `.gitignore`, `package.json` (scripts), `package-lock.json`
- Criar: `src/database/seed-images/` (as 8 imagens dos pratos, renomeadas), `src/database/knex/seeds/01_demo_admin.js`, `src/database/knex/seeds/02_catalog.js`
- Remover do Git: `src/database/knex/seeds/category.js` (com `git mv` para `02_catalog.js`), `src/database/database.db` e os arquivos de `tmp/` e `tmp/uploads/`, menos os `.gitkeep`. A remoção usa `git rm --cached`, então os arquivos continuam no disco.

- [ ] **Passo 1 (dependências):** rodar `npm audit fix`, sem `--force`, e anotar o resultado antes e depois. O alerta crítico do `tar` só some com `sqlite3@6`, que é uma versão major e fica fora do "dentro das versões compatíveis" do roteiro. **Decisão pendente:** ver o fim do plano.
- [ ] **Passo 2:** fazer um backup do banco atual: renomear para `src/database/database.backup-2026-12-01.db`, sem apagar.
- [ ] **Passo 3:** no `.gitignore`, incluir `src/database/*.db`, `tmp/*`, `!tmp/.gitkeep`, `!tmp/uploads/`, `tmp/uploads/*` e `!tmp/uploads/.gitkeep`. Depois, rodar o `git rm --cached` dos arquivos listados acima.
- [ ] **Passo 4:** copiar as imagens originais de `tmp/uploads/` para `seed-images/` com nomes legíveis: `salada-ravanello.png`, `spaguetti-gambe.png`, `torradas-de-parma.png`, `peachy-pastrie.png`, `macarons.png`, `prugna-pie.png`, `espresso.png` e `suco-de-maracuja.png`.
- [ ] **Passo 5:** escrever `01_demo_admin.js`. Ele lê `DEMO_ADMIN_EMAIL` e `DEMO_ADMIN_PASSWORD` (com `require("dotenv").config()`) e falha com uma mensagem clara se faltarem. Faz um upsert por e-mail, com `role: "admin"` e a senha em hash, sem apagar outros usuários.
- [ ] **Passo 6:** escrever `02_catalog.js`. Ele apaga `ingredients`, `dishes` e `category`, nessa ordem, e insere as categorias com ids fixos: 1 Refeições, 2 Sobremesas, 3 Bebidas. Depois, copia as imagens de `seed-images/` para `tmp/uploads/` e insere os pratos com `user_id` do admin de demonstração:

| Prato | Categoria | Preço | Ingredientes |
|---|---|---|---|
| Salada Ravanello | 1 | 25,00 | rabanete, folhas verdes, pão naan, gergelim |
| Spaguetti Gambe | 1 | 79,97 | massa fresca, camarão, pesto |
| Torradas de Parma | 1 | 25,97 | presunto de parma, rúcula, pão de fermentação natural |
| Peachy Pastrie | 2 | 32,97 | massa folhada, pêssego, hortelã |
| Macarons | 2 | 79,97 | farinha de amêndoas, manteiga, claras, açúcar |
| Prugna Pie | 2 | 79,97 | ameixa, massa amanteigada, açúcar |
| Espresso | 3 | 15,97 | café |
| Suco de Maracujá | 3 | 13,97 | maracujá, água, açúcar |

  As descrições são as do banco atual, sem o " >" nos nomes. Isso corrige os "dados de exemplo" da Fase 3.

- [ ] **Passo 7:** em `package.json`, incluir os scripts `"migrate": "knex migrate:latest"`, `"seed": "knex seed:run"` e `"start": "node src/server.js"`.
- [ ] **Passo 8 (verificar):** `npm run migrate && npm run seed` num banco vazio. Depois:
  - `GET /dishes` devolve os 8 pratos;
  - `GET /files/<foto>` devolve uma imagem;
  - o login do admin de demonstração funciona;
  - `git status` não mostra `.db` nem imagens de `tmp/`.
- [ ] **Passo 9:** mostrar o diff, aguardar o OK e fazer dois commits:
  - `chore(seguranca): atualizar dependencias vulneraveis` (o lockfile);
  - `feat(seguranca): tirar banco e uploads do Git e criar seed de demonstracao`.

## Front-end (`D:\Projetos\FoodExplorer-Front-end`)

### Tarefa 6: sessão mais segura no front

**Arquivos:**
- Modificar: `src/hooks/auth.jsx`, `src/pages/SignUp/index.jsx` (linha 25), `src/pages/New/index.jsx` (linha 49)

**Interfaces:**
- Consome: `POST /sessions` responde `{ user: { id, name, role }, token }` (Tarefa 2). A falta de permissão é 403, então só o 401 indica uma sessão inválida.

- [ ] **Passo 1:** remover os dois `console.log`. O do cadastro imprime a senha.
- [ ] **Passo 2:** em `signIn`, guardar no estado e no `localStorage` só `{ id, name, role }`. Na leitura inicial do `localStorage`, aplicar o mesmo filtro, porque sessões antigas ainda têm o hash.
- [ ] **Passo 3:** `signOut` também apaga `api.defaults.headers.common["Authorization"]`.
- [ ] **Passo 4:** no `AuthProvider`, registrar um interceptor com `api.interceptors.response.use` dentro de um `useEffect`, com `eject` na limpeza. Se `error.response?.status === 401` e a URL não começar com `/sessions`, ele chama `signOut()`. Em todos os casos, ele devolve `Promise.reject(error)`.
- [ ] **Passo 5 (verificar no navegador):**
  - login com senha errada mostra o aviso e não quebra;
  - login correto funciona;
  - no DevTools, em Application e depois Local Storage, o usuário salvo não tem `password`;
  - trocar o `AUTH_SECRET` no `.env` e reiniciar a API simula um token expirado: a próxima ação leva de volta ao login;
  - o cadastro não imprime nada no console.
- [ ] **Passo 6:** `npx eslint src/hooks/auth.jsx src/pages/SignUp src/pages/New` não mostra erros novos.
- [ ] **Passo 7:** mostrar o diff, aguardar o OK e fazer o commit `fix(seguranca): sessao sem dados sensiveis e logout automatico no 401`.

### Tarefa 7: registro da fase

**Arquivos:**
- Criar: `docs/evolucao/fase-1-seguranca.md` (no front)
- Atualizar: a nota do Vault `02 - Projetos/Portfolio/Reformulacao do Food Explorer.md` (status, etapa marcada e decisões)

- [ ] **Passo 1:** escrever o registro: o que mudou, por quê, o antes e o depois de cada falha, o `npm audit` antes e depois, e a dependência nova (`dotenv`).
- [ ] **Passo 2:** mostrar o texto, aguardar o OK e fazer o commit `docs: registro da fase 1 (seguranca)`.

---

## Decisões pendentes
1. **`sqlite3@6`:** o `npm audit fix` comum não resolve o alerta crítico do `tar`, que só sai com `sqlite3@6` (versão major). O `tar` é usado na instalação do módulo nativo, não quando a API está rodando, então o risco real é baixo.
   - **Recomendação:** tentar o `sqlite3@6` num commit separado, conferir as migrations, o seed e as rotas, e reverter esse commit se algo quebrar.
   - Isso amplia um pouco a regra "dentro das versões compatíveis" do roteiro, por isso depende do OK do proprietário.
2. **Admin de demonstração público:** quando o site for publicado (Fase 7), uma conta de admin com senha divulgada permite que qualquer pessoa apague pratos. Isso será decidido na Fase 7. Opções: conta de demonstração só de cliente, ou seed que se restaura sozinho.

## Observação
Tirar o banco e as imagens do Git vale daqui para frente. As versões antigas continuam no histórico, inclusive na tag `v1-original` e no GitHub, que já é público. O banco de 2025 tem só hashes bcrypt de contas de teste. Reescrever o histórico não faz sentido aqui e iria contra a ideia de "o Git conta a evolução".
