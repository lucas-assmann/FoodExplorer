# Fase 2 (bugs do back-end): plano de implementação

> **Modo de execução:** o Claude implementa as tarefas na sessão, e o proprietário acompanha pelo VS Code. Ao fim de cada tarefa, o Claude mostra o diff, explica cada mudança, roda a verificação e só faz o commit depois do OK. Os passos usam caixas de seleção (`- [ ]`).

**Objetivo:** corrigir os bugs do back-end listados na Fase 2 do `roteiro.md`, de forma que o ciclo completo de um prato (criar, ver, buscar, editar, trocar a foto e excluir) funcione e deixe o disco e o banco consistentes.

**Arquitetura:** a leitura de pratos passa a sair de um módulo pequeno, `src/repositories/dishes.js`, usado pelos dois controllers de pratos. Criar e editar rodam dentro de transações do Knex. Os arquivos só são movidos ou apagados depois que o banco confirmou a operação. As respostas de sucesso passam a devolver o prato e as de erro mantêm `{ status: "error", message }`.

**Stack:** Node 24, Express 4, Knex 3 e `sqlite3` 6. Sem dependências novas.

**Spec:** `docs/evolucao/roteiro.md`, seção "Fase 2: bugs do back-end".

## Restrições globais
- A stack não muda e esta fase não adiciona dependências.
- O trabalho acontece na branch `reformulacao` do back, com um commit por tarefa e sem push.
- As mensagens de erro ficam em português, com acentos, no formato `{ status: "error", message }`.
- O `.env` e o banco nunca são commitados. Este plano não registra senhas nem segredos.
- Os testes automatizados ficam para a Fase 5. Nesta fase, a verificação é feita com `curl` contra a API rodando localmente.
- O front não pode quebrar. Ele não lê o corpo das respostas de criar, editar e excluir, só o de `GET /dishes` e `GET /dishes/:id`, cujo formato se mantém.

## Preparação da verificação
O Claude não lê o `.env`. Para ter tokens, a verificação usa duas contas de teste locais:
- `admin-fase2@email.com`: criada por `POST /users` e promovida a `admin` com um script `node -e` do Knex.
- `cliente-fase2@email.com`: criada por `POST /users`.

As senhas são geradas na hora e guardadas só no scratchpad da sessão. As duas contas somem quando o banco é recriado na Tarefa 4.

Ao longo do plano, `$ADMIN` e `$CLIENTE` são os tokens dessas contas, e `$API` é `http://localhost:3000`.

## Pontos de atenção na revisão
Situações que nenhuma verificação do roteiro cobre por completo. Cada uma tem um teste na tarefa responsável:
1. **Busca com `%` ou `_`:** o Knex não escapa os curingas do `LIKE`, então buscar `%` hoje devolve todos os pratos. O esperado é procurar o texto literal (Tarefa 1).
2. **Prato que aparece duas vezes na busca:** quando o termo bate com dois ingredientes do mesmo prato, ele deve aparecer só uma vez (Tarefa 1).
3. **Falha no banco depois do upload:** se o `insert` ou o `update` falhar, a foto nova não pode ficar no disco nem trocar a antiga (Tarefa 2).
4. **Rota inexistente e JSON malformado:** hoje viram 404 em HTML e 500. O esperado é 404 e 400 em JSON (Tarefa 3).
5. **Banco antigo depois de renomear a migration:** o Knex acusa "migration directory is corrupt" num banco criado com os nomes antigos. Esse banco precisa ser recriado, sem perda, porque vem do seed (Tarefa 4).

Limitação conhecida, que fica fora desta fase: o `LIKE` do SQLite só ignora maiúsculas e minúsculas em ASCII. "maracuja", sem acento, não encontra "Maracujá".

---

## Back-end (`D:\Projetos\FoodExplorer-Back-end`)

### Tarefa 1: leitura de pratos (404 e busca por ingrediente)

**Arquivos:**
- Criar: `src/repositories/dishes.js`
- Modificar: `src/controllers/DishesController.js` (`indexOne`, `indexAll` e remoção do método `search`, que não tem rota)

**Interfaces:**
- Produz:
  - `findDishWithIngredients(id: number, db = knex): Promise<object | null>`: o prato com `ingredients: [{ id, name }]`, ordenados por `name`, ou `null`. O parâmetro `db` aceita uma transação.
  - `searchDishes(term: string | null): Promise<object[]>`: sem termo, devolve todos. Com termo, devolve os pratos cujo `name`, `description` ou algum ingrediente contém o termo literal, sem repetir prato. Ordena por `category_id` e `name`.
- `escapeLike(text: string): string` fica privado no módulo. Ele troca `\`, `%` e `_` por `\\`, `\%` e `\_`, e a consulta usa `LIKE ? ESCAPE '\'`.

- [ ] **Passo 1 (ver o bug):**
  - `curl -s -H "Authorization: Bearer $ADMIN" $API/dishes/999` devolve 200 com `{"ingredients":[]}`.
  - `curl -s -G --data-urlencode "search=camarão" -H "Authorization: Bearer $ADMIN" $API/dishes` devolve `[]`.
  - `search=%` devolve os 8 pratos.
- [ ] **Passo 2:** implementar `src/repositories/dishes.js` com as duas funções acima. A busca usa `whereExists` sobre `ingredients`, ou `distinct`, para não repetir prato.
- [ ] **Passo 3:** fazer `indexOne` usar `findDishWithIngredients` e lançar `AppError("Prato não encontrado.", 404)` quando vier `null`. Fazer `indexAll` usar `searchDishes`. Apagar o método `search`.
- [ ] **Passo 4 (verificar):**
  - `GET /dishes/999` responde 404 com `{"status":"error","message":"Prato não encontrado."}`.
  - `GET /dishes/abc` responde 400 (validação da Fase 1).
  - `search=camarão` devolve só "Spaguetti Gambe".
  - `search=açúcar` devolve "Macarons", "Prugna Pie" e "Suco de Maracujá", cada um uma vez.
  - `search=pesto` devolve "Spaguetti Gambe", pela descrição e pelo ingrediente, uma vez só.
  - `search=%` e `search=_` devolvem `[]`.
  - Sem `search`, volta a lista de 8 pratos, no mesmo formato de antes.
- [ ] **Passo 5:** mostrar o diff, aguardar o OK e fazer o commit `fix(pratos): 404 para prato inexistente e busca por ingrediente`.

### Tarefa 2: fotos dos pratos (criar, trocar e excluir)

**Arquivos:**
- Modificar: `src/controllers/DishesController.js` (`create`, `update` e `delete`), `src/controllers/DishesPhotoController.js`

**Interfaces:**
- Consome: `findDishWithIngredients` (Tarefa 1). Consome também `DiskStorage.saveFile(file)` (move de `tmp/` para `tmp/uploads/` e devolve o nome) e `DiskStorage.deleteFile(file)` (apaga de `tmp/uploads/` e ignora arquivo inexistente). As duas já existem.

**Ordem das operações**, que é a correção em si:
- **Criar:** valida o corpo. Abre uma transação e insere o prato e os ingredientes. Depois do commit da transação, move a foto com `saveFile`. Se a transação falhar, o arquivo continua em `tmp/` e o handler de erro do `server.js` o apaga, como já faz.
- **Editar:** o `update` do prato e a troca dos ingredientes rodam numa transação. Se os ingredientes falharem, o prato não fica meio editado.
- **Trocar a foto:** move a foto nova com `saveFile` e atualiza `photo` no banco. Se o `update` falhar, apaga a foto nova com `deleteFile` e relança o erro. Só depois do `update`, apaga a foto antiga com `deleteFile(dish.photo)`. O bug era o código ler `dish.image`, coluna que não existe.
- **Excluir:** apaga o prato no banco (os ingredientes saem por `ON DELETE CASCADE`) e depois `deleteFile(dish.photo)`.

- [ ] **Passo 1 (ver o bug):**
  - Criar um prato com `curl -F` (foto: `src/database/seed-images/espresso.png`) e conferir que o arquivo ficou em `tmp/` e não em `tmp/uploads/`. `GET /files/<photo>` responde 404.
  - Trocar a foto de um prato e conferir que a antiga continua em `tmp/uploads/`.
- [ ] **Passo 2:** implementar as quatro ordens de operação acima.
- [ ] **Passo 3 (verificar), contando os arquivos de `tmp/` e de `tmp/uploads/` antes e depois de cada operação:**
  - **Criar:** responde 201, `GET /files/<photo>` responde 200 e `tmp/` não fica com sobra.
  - **Criar com `category_id: 99`:** responde 400 e nenhum arquivo novo aparece em `tmp/` nem em `tmp/uploads/`.
  - **Editar** (`PUT /dishes/:id` com JSON): os ingredientes novos substituem os antigos.
  - **Trocar a foto:** a nova é servida e a antiga some de `tmp/uploads/`.
  - **Trocar a foto de um prato inexistente** (`PATCH /dishes/photo/999`): responde 404 e a foto enviada não fica em lugar nenhum.
  - **Excluir:** a foto some de `tmp/uploads/` e `GET /dishes/:id` responde 404.
  - **Cliente comum:** recebe 403 em criar, editar, trocar a foto e excluir, sem sobrar arquivo.
- [ ] **Passo 4:** mostrar o diff, aguardar o OK e fazer o commit `fix(pratos): fotos salvas, trocadas e apagadas no lugar certo`.

### Tarefa 3: respostas e erros padronizados

**Arquivos:**
- Modificar: `src/controllers/DishesController.js`, `src/controllers/DishesPhotoController.js`, `src/controllers/UsersController.js`, `src/server.js`

**Interfaces:**
- Consome: `findDishWithIngredients` (Tarefa 1).
- Produz o contrato que o front usa a partir da Fase 3:

| Rota | Sucesso |
|---|---|
| `POST /users` | 201 `{ id, name, email, role }` |
| `POST /dishes` | 201, prato com `ingredients` |
| `PUT /dishes/:id` | 200, prato com `ingredients` |
| `PATCH /dishes/photo/:id` | 200, prato com `ingredients` |
| `DELETE /dishes/:id` | 204, sem corpo |
| Erro de qualquer rota | `{ status: "error", message }` com o código certo |

- [ ] **Passo 1:**
  - **Controllers:** passam a devolver o que está na tabela.
  - **Checagens de papel:** saem as que repetiam o middleware `verifyUserAuthorization("admin")`. Elas faziam uma consulta extra e davam 500 se o usuário tivesse sido apagado.
  - **Mensagens:** padronizar com acentos ("Prato não encontrado.", sem "nao").
- [ ] **Passo 2:** no `server.js`:
  - depois das rotas e do `/files`, um handler de 404 que responde `{ status: "error", message: "Rota não encontrada." }`;
  - no handler de erro, `error.type === "entity.parse.failed"` responde 400 com "JSON inválido.";
  - o 500 responde "Erro interno do servidor.".
- [ ] **Passo 3 (verificar):**
  - cada rota da tabela responde com o código e o corpo previstos;
  - `GET /nao-existe` responde 404 em JSON;
  - um `POST /sessions` com corpo `{email:` e `Content-Type: application/json` responde 400 em JSON;
  - o front continua listando, abrindo e excluindo pratos no navegador.
- [ ] **Passo 4:** mostrar o diff, aguardar o OK e fazer o commit `refactor(api): respostas e erros padronizados`.

### Tarefa 4: ordem das migrations

**Arquivos:**
- Renomear com `git mv`: `src/database/knex/migrations/20250612051526_create_category_table.js` para `20250612042000_create_category_table.js`, que fica antes de `20250612042432_create_dishes_table.js`.

- [ ] **Passo 1:** parar a API e renomear o banco local `src/database/database.db` para `src/database/database.pre-fase-2.db`, sem apagar (o `.gitignore` já cobre `*.db`).
- [ ] **Passo 2:** fazer o `git mv` da migration.
- [ ] **Passo 3 (verificar):**
  - `npm run migrate` roda as 4 migrations na ordem users, category, dishes, ingredients;
  - `npm run seed` recria os 8 pratos;
  - `PRAGMA foreign_key_check` não devolve nada;
  - a API sobe e `GET /dishes` traz os 8 pratos.
- [ ] **Passo 4:** mostrar o diff, aguardar o OK e fazer o commit `fix(banco): criar category antes de dishes nas migrations`.

## Front-end (`D:\Projetos\FoodExplorer-Front-end`)

### Tarefa 5: registro da fase

**Arquivos:**
- Criar: `docs/evolucao/fase-2-bugs-back.md`, no mesmo formato de `fase-1-seguranca.md`
- Atualizar: a nota do Vault `02 - Projetos/Portfolio/Reformulacao do Food Explorer.md` (status, etapa marcada e histórico)

- [ ] **Passo 1:** escrever o registro com:
  - uma tabela de antes e depois de cada bug, com o commit;
  - o novo contrato das respostas;
  - a limitação de acentos na busca;
  - o que foi verificado e o que não foi.
- [ ] **Passo 2:** mostrar o texto, aguardar o OK e fazer o commit `docs: registro da fase 2 (bugs do back-end)`. Depois, atualizar e commitar a nota do Vault.

---

## Já resolvido na Fase 1
- **403 para falta de permissão:** o roteiro lista esse item na Fase 2, mas ele foi antecipado na Fase 1 (commit `1c52297`), porque o logout automático no 401 dependia dele.

## Fora desta fase
- **Encode da busca no front:** o front monta `?search=` sem `encodeURIComponent`. Fica para a Fase 3.
- **Duplicação nos controllers:** a separação de regras e acesso ao banco nos controllers fica para a Fase 5. Aqui entra só o `repositories/dishes.js`, porque a leitura do prato com ingredientes é usada por cinco rotas.
