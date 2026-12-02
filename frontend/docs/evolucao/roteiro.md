# Roteiro de evolução do Food Explorer

Criado em 2026-12-01 e aprovado no mesmo dia.

## Por que reformular
O Food Explorer foi o projeto final da Formação Explorer (Rocketseat) e está parado desde junho de 2025. A reformulação existe para mostrar **a minha evolução geral como desenvolvedor**. O resultado vai para o portfólio e para um post no LinkedIn com o antes e o depois.

## Regras do jogo
- **A stack não muda.** Back: Node, Express, Knex e SQLite. Front: React, Vite e styled-components. A evolução precisa aparecer em como o código é escrito e no que o produto entrega, não na troca de ferramentas.
- **Ficam de fora:** TypeScript, Next.js, Postgres e monorepo.
- **Os repositórios são os mesmos.** A versão original fica guardada na tag `v1-original` (em `main`, commit de 2025-06). O trabalho acontece na branch `reformulacao` dos dois repositórios, com commits pequenos e sem push até haver um pedido.
- **Dependências novas só como ferramenta.** Bibliotecas pequenas de apoio (por exemplo `dotenv` ou uma de testes como dependência de desenvolvimento) entram só quando resolvem um problema real, e cada uma é anotada no registro.
- **Cada fase gera registro.** O que mudou, por que mudou e, quando couber, capturas novas ao lado das antigas.

## Fase 0: registro do antes (concluída)
- A tag `v1-original` foi criada nos dois repositórios.
- As capturas estão em `docs/evolucao/antes/`: login, cadastro, home de admin e de cliente, prato, novo prato, editar prato e as telas de celular.

## Fase 1: segurança
**Back-end**
- Carregar o `.env` com `dotenv` e fazer a API recusar subir sem `AUTH_SECRET`. Hoje o segredo do JWT é sempre `'default'`, o que permite forjar um token de admin.
- Tirar o hash da senha das respostas: o login devolve o usuário inteiro.
- Validar o corpo e os parâmetros das rotas (campos obrigatórios, tipos, tamanho e formato do e-mail) e devolver erros 400 claros.
- Atualizar as dependências vulneráveis dentro das versões compatíveis. O `npm audit` aponta 21 vulnerabilidades, 2 delas críticas.
- Restringir o upload a imagens, com um limite de tamanho.
- Tirar `database.db` e as imagens enviadas do Git. Criar um seed com as categorias, os pratos de exemplo e um admin de demonstração, com e-mail e senha vindos do `.env`. Esse seed substitui a edição manual do banco.
- Tornar a origem do CORS e a porta configuráveis por variável de ambiente.

**Front-end**
- Remover o `console.log` do cadastro, que imprime a senha no console.
- Parar de guardar o objeto do usuário com dados desnecessários no `localStorage` (o back passa a mandar só o necessário).
- Fazer logout automático quando o token expira (resposta 401).

## Fase 2: bugs do back-end
- **Foto ao criar prato:** a imagem fica em `tmp/` e não vai para `tmp/uploads`, que é a pasta servida.
- **Troca de foto:** o código procura `dish.image`, mas a coluna se chama `photo`. A foto antiga nunca é apagada.
- **Exclusão de prato:** não apaga a foto do disco.
- **Prato inexistente:** `GET /dishes/:id` devolve um objeto vazio em vez de 404.
- **Busca:** não procura por ingrediente, embora o front diga que sim.
- **Códigos de erro:** falta de permissão hoje responde 401, mas o correto é 403.
- **Migrations:** a tabela `dishes` referencia `category`, que só é criada depois. A ordem precisa ser corrigida.
- **Respostas:** padronizar o formato das respostas e dos erros.

## Fase 3: bugs e experiência no front-end
- **Botão "Editar prato":** navega para a própria página em vez de `/dishes/update/:id`. Hoje a edição só abre digitando a URL.
- **Edição:** a categoria não vem preenchida, os ingredientes vazam por cima do campo de preço e o botão tem o erro de digitação "Exluir".
- **Categorias:** os nomes das seções são fixos no código, e a seção "Pratos Principais" mostra as sobremesas. As categorias passam a vir da API.
- **Preço:** padronizar no formato brasileiro (hoje aparecem tanto "R$ 25.00" quanto "79,97").
- **Dados de exemplo:** nomes de pratos com " >" no final e ingredientes trocados entre pratos. Isso é corrigido no seed.
- **Avisos:** trocar os `alert` por mensagens na própria tela, com um componente próprio.
- **Carregamento:** incluir estados de carregamento, de lista vazia e de erro.
- **Detalhes:** título da aba ("Vite + React"), rodapé com "© 2023", URL da API vinda de `VITE_API_URL` e props transitórias do styled-components (os avisos `isAdmin` e `isNew` no console).
- **Busca no desktop:** conferir se a busca do cabeçalho funciona, porque hoje ela só aparece ligada à API no menu do celular.

## Fase 4: visual e responsividade
- **Celular:** os cards do carrossel ficam estreitos e vazios, e as setas ficam por cima do card.
- **Acessibilidade:** textos alternativos, foco visível, contraste e rótulos nos campos.
- **Decisão pendente:** manter o layout do Figma da Rocketseat e lapidá-lo, ou criar uma identidade visual própria. Decido isso no começo da fase, com protótipos para comparar.

## Fase 5: qualidade
- **Lint:** ESLint sem avisos no front e uma configuração equivalente no back.
- **Testes do back:** testes automatizados nas rotas principais (cadastro, login, permissões e CRUD de pratos), com as ferramentas como dependência de desenvolvimento.
- **Organização do back:** separar validação, regras e acesso ao banco nos controllers que hoje misturam tudo.

## Fase 6: funcionalidades (decisão pendente)
O botão "(0) Pedidos" e o "incluir" no prato aparecem, mas não fazem nada. A escolha é entre implementar o carrinho e os pedidos (e talvez os favoritos) ou esconder esses botões até existirem. Decido no começo da fase.

## Fase 7: deploy
- **Front:** na Vercel.
- **API:** precisa de um lugar onde o SQLite e as imagens não sejam apagados a cada deploy. Vou levantar as opções (hospedagem com disco persistente ou armazenamento externo para as imagens) e os custos antes de decidir.
- **Seu OK:** nada é publicado sem pedido explícito.

## Fase 8: documentação e divulgação
- **READMEs novos nos dois repositórios:** como rodar, variáveis de ambiente, conta de demonstração e link do site publicado.
- **`docs/evolucao/README.md`:** a comparação do antes e do depois, com capturas lado a lado e a lista do que mudou em cada fase.
- **Post do LinkedIn:** um rascunho, que só sai publicado por você.
- **Vault:** uma nota de portfólio, proposta pelo fluxo normal de aprovação.

## Ordem e critério de pronto
A ordem é 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8. Segurança e bugs vêm antes do visual, porque o deploy depende deles.

Uma fase está pronta quando:
- o que foi prometido funciona rodando localmente;
- o lint passa;
- os testes passam, quando existirem;
- o registro da fase está escrito.
