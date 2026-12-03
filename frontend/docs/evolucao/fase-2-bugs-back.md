# Fase 2: bugs do back-end

Registro de 2026-12-03. O plano está em [fase-2-bugs-back-plano.md](fase-2-bugs-back-plano.md) e o roteiro geral em [roteiro.md](roteiro.md).

## Resumo
Na versão original, o ciclo de vida de um prato tinha falhas em quase todas as etapas:
- a foto de um prato recém-criado não aparecia;
- trocar ou excluir deixava arquivos órfãos no disco;
- a busca prometia procurar por ingrediente, mas não procurava;
- um prato inexistente devolvia 200 com um objeto vazio;
- cada rota respondia num formato diferente.

Esta fase corrigiu tudo isso em 4 commits no back, sem dependências novas.

## Antes e depois

| Bug | Antes | Depois | Commit |
|---|---|---|---|
| Foto ao criar prato | A imagem ficava em `tmp/` e `/files/<foto>` respondia **404**. O prato aparecia sem foto. | A imagem vai para `tmp/uploads/` depois que o banco confirma, e `/files` responde 200. | `44260b3` |
| Troca de foto | O código procurava `dish.image`, coluna que não existe, e a foto antiga nunca era apagada. | A foto antiga é apagada depois que a nova está no banco. Se o banco falhar, a foto nova é apagada e a antiga continua valendo. | `44260b3` |
| Exclusão de prato | A foto ficava no disco. | A foto é apagada depois do banco, e os ingredientes saem por `ON DELETE CASCADE`. | `44260b3` |
| Criar e editar pela metade | O prato e os ingredientes eram gravados em passos soltos, e uma falha no meio deixava o prato incompleto. | Os dois passos rodam numa transação do Knex. Editar também atualiza `updated_at`, que antes nunca mudava. | `44260b3` |
| Prato inexistente | `GET /dishes/999` respondia **200** com `{"ingredients":[]}`. | Responde **404** "Prato não encontrado.". | `733b6c5` |
| Busca por ingrediente | Buscar "camarão" ou "açúcar" não trazia nada. | Procura no nome, na descrição e nos ingredientes, e cada prato aparece uma vez só. | `733b6c5` |
| Curingas na busca | Buscar `%` ou `_` devolvia **todos** os pratos. | `%`, `_` e `\` são procurados como texto. | `733b6c5` |
| Formato das respostas | Criar respondia 201 vazio, editar e excluir respondiam uma *string* solta, e trocar a foto devolvia o prato sem ingredientes. | Seguem um único contrato (abaixo). | `5a7ee40` |
| Erros fora do padrão | Uma rota inexistente devolvia uma página HTML, um JSON malformado dava 500 e as mensagens misturavam inglês com português sem acento. | Sempre `{ status, message }` em JSON e em português: 404 "Rota não encontrada.", 400 "JSON inválido." e 409 para e-mail já cadastrado. | `5a7ee40` |
| Checagem de admin repetida | Cada controller consultava o usuário de novo para conferir o papel, o que dava 500 se o usuário tivesse sido apagado. | Só o middleware `verifyUserAuthorization` confere o papel. | `5a7ee40` |
| Ordem das migrations | A tabela `dishes` referenciava `category`, que só era criada depois. | A migration de `category` roda antes. | `bf05e1b` |

## Contrato das respostas

| Rota | Sucesso |
|---|---|
| `POST /users` | 201 `{ id, name, email, role }` |
| `POST /sessions` | 200 `{ user: { id, name, role }, token }` |
| `GET /dishes?search=` | 200, lista de pratos |
| `GET /dishes/:id` | 200, prato com `ingredients: [{ id, name }]` |
| `POST /dishes` | 201, prato com `ingredients` |
| `PUT /dishes/:id` | 200, prato com `ingredients` |
| `PATCH /dishes/photo/:id` | 200, prato com `ingredients` |
| `DELETE /dishes/:id` | 204, sem corpo |
| Qualquer erro | `{ status: "error", message }`, com 400, 401, 403, 404, 409 ou 500 |

## Decisões tomadas durante a fase
- **Módulo `src/repositories/dishes.js`:** a leitura de um prato com os ingredientes é usada por cinco rotas, então ficou num lugar só. A organização completa dos controllers fica para a Fase 5.
- **Ordem "banco primeiro, disco depois":** a foto só muda de lugar, ou é apagada, depois que o banco confirmou. Se algo falhar, o pior caso é um arquivo sobrando, e nunca um prato apontando para uma foto que não existe.
- **409 para e-mail repetido:** o código diz "conflito" em vez de "pedido inválido". O front só mostra a mensagem, então não muda nada para ele.
- **Renomear a migration em vez de criar uma nova:** o projeto ainda não tem banco publicado. Os bancos locais vêm do seed e podem ser recriados.

## Como foi verificado
Com a API rodando localmente e contas de teste criadas só para isso, sem ler o `.env`:
- **Busca** (pelo `fetch` do Node, com UTF-8):
  - `camarão` → Spaguetti Gambe;
  - `açúcar` → Macarons, Prugna Pie e Suco de Maracujá;
  - `pesto` → um resultado só;
  - `%`, `_` e `\` → nenhum.
- **Fotos:** os arquivos de `tmp/` e de `tmp/uploads/` foram contados antes e depois de cada operação:
  - criar, trocar e excluir deixam o disco consistente;
  - criar com categoria inválida, trocar a foto de um prato inexistente e as quatro tentativas de um cliente comum (403) não deixam nenhum arquivo.
- **Contrato:** 15 chamadas, cada uma com o código e o corpo da tabela acima.
- **Migrations:** num banco vazio, a ordem foi users, category, dishes e ingredients, e `PRAGMA foreign_key_check` não acusou nada.
- **Front:** no navegador, a home carregou os 8 pratos com fotos, o detalhe de um prato abriu com os ingredientes e a exclusão pela tela de edição funcionou com o 204.
- **O que não foi testado:** a falha do banco *no meio* de uma transação, ou do `update` da foto. Esses casos não podem ser provocados pela API sem alterar o código, e ficam para os testes automatizados da Fase 5.

## Limitações conhecidas
- **Busca sem acento:** o `LIKE` do SQLite só ignora maiúsculas e minúsculas em ASCII, então "maracuja", sem acento, não encontra "Maracujá".
- **Encode da busca no front:** o front ainda monta `?search=` sem `encodeURIComponent`. Isso é corrigido na Fase 3.
