# Food Explorer: back-end

A API REST do [Food Explorer](../README.md). Ela cuida de contas e login, cardápio, favoritos e pedidos, e guarda as fotos dos pratos.

**No ar:** https://foodexplorer-back-end-n5hl.onrender.com, em modo de demonstração (ver [abaixo](#modo-de-demonstração)).

## Tecnologias
- **Node.js 24** e **Express**;
- **Knex** e **SQLite**, com migrations e seeds;
- **JWT** para autenticação e **bcrypt** para as senhas;
- **Multer** para o upload das fotos, só imagens e com limite de tamanho;
- **Jest** e **Supertest** nos testes, e **ESLint**.

## Como rodar
```bash
npm install
cp .env.example .env
npm run migrate   # cria as tabelas
npm run seed      # categorias, 8 pratos com fotos e a conta de admin
npm run dev       # http://localhost:3000
```

### Variáveis de ambiente
| Variável | Para quê |
|---|---|
| `AUTH_SECRET` | Segredo dos tokens JWT, com no mínimo 32 caracteres. A API não sobe sem ele. Para gerar um: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `PORT` | Porta da API. O padrão é `3000`. |
| `CORS_ORIGINS` | Endereços do front-end que podem chamar a API, separados por vírgula. |
| `DEMO_ADMIN_EMAIL` e `DEMO_ADMIN_PASSWORD` | A conta de admin que o seed cria. |
| `DEMO_MODE` | Só no deploy. Liga o modo de demonstração. |

## Scripts
| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe a API com recarga automática (nodemon). |
| `npm start` | Sobe a API. |
| `npm run migrate` | Aplica as migrations. |
| `npm run seed` | Recria as categorias e os pratos de exemplo e cria o admin. |
| `npm test` | Roda os testes, num banco em memória. O banco de desenvolvimento não é tocado. |
| `npm run lint` | Roda o ESLint. |
| `npm run start:demo` | Modo de demonstração: apaga o banco e as fotos, recria tudo com o seed e sobe a API. Só roda com `DEMO_MODE=true`. |

## Rotas
Todas as rotas, exceto o cadastro e o login, pedem o token no cabeçalho `Authorization: Bearer <token>`.

| Método e rota | Quem | O que faz |
|---|---|---|
| `POST /users` | todos | Cria uma conta de cliente. |
| `GET /users/me` e `PUT /users/me` | logado | Mostra e edita o perfil e o endereço de entrega. |
| `POST /sessions` | todos | Faz o login e devolve o token. |
| `GET /categories` | logado | Lista as categorias. |
| `GET /dishes` | logado | Lista os pratos. Aceita a busca por nome ou ingrediente. |
| `GET /dishes/:id` | logado | Mostra um prato. |
| `POST /dishes` | admin | Cria um prato, com a foto em `multipart/form-data`. |
| `PUT /dishes/:id` | admin | Edita um prato. |
| `PATCH /dishes/photo/:id` | admin | Troca a foto de um prato. |
| `DELETE /dishes/:id` | admin | Exclui um prato e a foto dele. |
| `GET /favorites` | cliente | Lista os favoritos. |
| `PUT /favorites/:dish_id` e `DELETE /favorites/:dish_id` | cliente | Favorita e desfavorita um prato. |
| `POST /orders/quote` | cliente | Confere a sacola com os preços atuais e avisa dos pratos que não existem mais. |
| `POST /orders` | cliente | Cria um pedido (pagamento simulado). |
| `GET /orders` | logado | Lista os pedidos: os do cliente, ou todos, para o admin. |
| `PATCH /orders/:id/status` | admin | Muda o status para pendente, preparando ou entregue. |

As fotos ficam em `tmp/uploads` e são servidas em `/files/<nome-do-arquivo>`.

Os erros voltam sempre no mesmo formato, com o código HTTP certo: 400 para dados inválidos, 401 sem login, 403 sem permissão e 404 para o que não existe.

## Organização
```
src/
├── configs/        # variáveis de ambiente, autenticação e upload
├── controllers/    # recebem a requisição e devolvem a resposta
├── services/       # regras de negócio (criar prato, fechar pedido...)
├── repositories/   # acesso ao banco com o Knex
├── validators/     # validação do corpo das requisições
├── middlewares/    # autenticação e permissão por papel
├── providers/      # gravação das fotos no disco
├── database/knex/  # migrations e seeds
├── demo/           # modo de demonstração do deploy
├── routes/
├── app.js          # monta o Express (usado também pelos testes)
└── server.js       # sobe o servidor
tests/              # testes das rotas com Jest e Supertest
```

## Modo de demonstração
No Render, a API sobe com `npm run start:demo` e `DEMO_MODE=true`. O plano gratuito apaga o disco quando o serviço reinicia, então a cada início a API:
- apaga o banco e as fotos enviadas;
- recria as tabelas e roda o seed, com os 8 pratos e a conta de admin;
- gera um segredo novo para os tokens. Assim, um login de antes do reinício não abre a conta de outra pessoa, já que os ids dos usuários se repetem.

Sem `DEMO_MODE=true`, o comando para com um erro e não apaga nada.
