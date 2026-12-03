# Fase 3 (bugs e experiência no front-end): plano de implementação

> **Modo de execução:** o Claude implementa as tarefas na sessão, e o proprietário acompanha pelo VS Code. Ao fim de cada tarefa, o Claude mostra o diff, explica cada mudança, roda a verificação e só faz o commit depois do OK. Os passos usam caixas de seleção (`- [ ]`).

**Objetivo:** fazer cada fluxo do front funcionar de ponta a ponta, com a API da Fase 2. Os fluxos são:
- entrar e cadastrar-se;
- ver a home por categoria;
- abrir, buscar, criar, editar e excluir pratos.

Além disso, os avisos passam a aparecer na própria tela, e a tela mostra estados de carregamento, de lista vazia e de erro.

**Arquitetura:**
- **Leitura de dados:** passa a usar alguns módulos pequenos e reaproveitados, como `utils/format.js` e os hooks `useCategories` e `useDishSearch`, em vez de código repetido em cada página.
- **Avisos:** um `ToastProvider` próprio, sem biblioteca, substitui o `alert`.
- **Categorias:** passam a vir de uma rota nova da API, `GET /categories`.

**Stack:** React 19, Vite 6, styled-components 6, React Router 7 e Axios no front. Express e Knex no back, só na Tarefa 1. Sem dependências novas.

**Spec:** `docs/evolucao/roteiro.md`, seção "Fase 3: bugs e experiência no front-end". O contrato da API está em `docs/evolucao/fase-2-bugs-back.md`.

## Restrições globais
- A stack não muda e esta fase não adiciona dependências.
- O trabalho acontece na branch `reformulacao`, com um commit por tarefa e sem push.
- Os textos da tela ficam em português, com acentos.
- **O visual é da Fase 4:** aqui só entram os ajustes de layout que corrigem algo quebrado, como os ingredientes que vazam por cima do campo de preço. Cores, tipografia e o layout do celular não mudam.
- **Pedidos são da Fase 6:** os botões "Pedidos" e "incluir" continuam como estão, sem função. Aqui só se corrige a quantidade compartilhada entre os cards.
- **Testes automatizados são da Fase 5:** nesta fase, a verificação é feita no navegador do app, com `npx eslint src` sem erros novos e `npm run build` passando.
- O `.env.local` do front nunca é commitado.

## Preparação da verificação
O Claude não lê o `.env` do back. Para entrar no site, ele cria duas contas de teste locais, `admin-fase3@email.com` (promovida a admin com um script do Knex) e `cliente-fase3@email.com`, com senhas geradas na hora e guardadas só no scratchpad da sessão. Antes de começar, o banco é recriado com `npm run migrate && npm run seed` se tiver sobrado algum prato de teste.

## Bugs encontrados na leitura, além dos listados no roteiro
1. **`Update`:** usa `const { navigate } = useNavigate()`, então `navigate` é `undefined`. O botão "voltar" e o redirecionamento depois de excluir não funcionam. A exclusão até apaga o prato, mas a tela fica parada.
2. **`New` e `Update`:** usam `categoryMap = { pratos: 1, bebidas: 2, sobremesas: 3 }`, mas no banco 2 é Sobremesas e 3 é Bebidas. Criar uma bebida a coloca em sobremesas.
3. **`Update`:** recebe `category_id` como número, mas o `<select>` usa as chaves `pratos`, `bebidas` e `sobremesas`. Por isso a categoria não aparece, `categoryMap[1]` vira `undefined` e salvar sem escolher de novo a categoria dá erro 400.
4. **`DishSlider`:** usa um único `quantity` para todos os cards da seção. Clicar em "+" num prato muda a quantidade de todos.
5. **Cabeçalho do admin no desktop:** clicar no logo leva a `/menu`, que é o menu do celular, em vez de `/`.
6. **`IngredientsItem`:** espalha `...rest` no contêiner e no `<input>` ao mesmo tempo. O `onChange` e o `placeholder` vão parar também na `<div>`.
7. **Busca:** dispara uma requisição a cada tecla, sem `encodeURIComponent`. Uma resposta antiga pode chegar depois da nova e mostrar o resultado errado.
8. **`hooks/dishes.jsx`:** o `DishProvider` não é usado em lugar nenhum.

## Pontos de atenção na revisão
Cada um tem uma verificação na tarefa responsável:
1. **Categoria sem pratos:** a seção não aparece na home, e não fica um carrossel vazio (Tarefa 4).
2. **Prato inexistente na URL** (`/dishes/999` e `/dishes/update/999`): mostra "Prato não encontrado" com o botão de voltar, em vez de uma tela vazia (Tarefa 5).
3. **Busca com resposta fora de ordem:** quem digita rápido sempre vê o resultado do último termo (Tarefa 6).
4. **Erro da API num formulário:** a mensagem do back aparece na tela, como "Categoria inválida." ou "A imagem deve ter no máximo 2 MB.", e não um texto genérico (Tarefa 3).
5. **Duplo clique em salvar:** o botão fica desabilitado enquanto a requisição está em andamento, e não cria dois pratos (Tarefa 5).

---

## Back-end (`D:\Projetos\FoodExplorer-Back-end`)

### Tarefa 1: rota de categorias

**Arquivos:**
- Criar: `src/controllers/CategoriesController.js`, `src/routes/categories.routes.js`
- Modificar: `src/routes/index.js`

**Interfaces:**
- Produz: `GET /categories`, que exige login e responde 200 com `[{ id, name }]` ordenado por `id`.

- [ ] **Passo 1:** implementar o controller (`index`), a rota com o middleware `Authentication` e o registro em `routes/index.js`.
- [ ] **Passo 2 (verificar):**
  - com token, `GET /categories` devolve `[{"id":1,"name":"Refeições"},{"id":2,"name":"Sobremesas"},{"id":3,"name":"Bebidas"}]`;
  - sem token, devolve 401 em JSON.
- [ ] **Passo 3:** mostrar o diff, aguardar o OK e fazer o commit `feat(api): rota de categorias`.

## Front-end (`D:\Projetos\FoodExplorer-Front-end`)

### Tarefa 2: configuração e utilitários

**Arquivos:**
- Criar: `.env.example`, `.env.local` (fora do Git), `src/utils/format.js`
- Modificar:
  - `src/services/api.js`
  - `index.html` (título e `lang`)
  - `src/components/footer/index.jsx`
  - `src/components/header/index.jsx` e `styles.js` (`$isAdmin`)
  - `src/components/ingredientsItem/index.jsx` e `styles.js` (`$isNew`)
- Remover: `src/hooks/dishes.jsx`, que não é usado.

**Interfaces:**
- Produz:
  - `api.defaults.baseURL` vem de `import.meta.env.VITE_API_URL`, com `http://localhost:3000` como padrão;
  - `formatPrice(value: number | string): string`, em `utils/format.js`, devolve `"R$ 25,00"` usando `Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })`;
  - `photoUrl(photo: string): string`, em `utils/format.js`, devolve `${api.defaults.baseURL}/files/${encodeURIComponent(photo)}`.

- [ ] **Passo 1:** escrever o `.env.example` com `VITE_API_URL=http://localhost:3000` e um comentário, e criar o `.env.local` com o mesmo valor.
- [ ] **Passo 2:** implementar as mudanças acima:
  - o título da aba vira "Food Explorer" e o HTML ganha `lang="pt-BR"`;
  - o rodapé mostra `© {ano atual} Food Explorer`;
  - as props do styled-components viram `$isAdmin` e `$isNew`;
  - o `IngredientsItem` espalha `...rest` só no `<input>`.
- [ ] **Passo 3:** trocar todos os `${api.defaults.baseURL}/files/...` por `photoUrl(...)` e todos os preços por `formatPrice(...)`. Isso vale para os cards, o detalhe do prato e o botão "incluir".
- [ ] **Passo 4 (verificar):**
  - a aba mostra "Food Explorer";
  - o console não mostra mais os avisos `isAdmin` e `isNew`;
  - os preços aparecem como "R$ 25,00" e "R$ 79,97" nos cards e no detalhe;
  - as fotos carregam;
  - o rodapé mostra o ano atual;
  - `npx eslint src` não mostra erros novos e `npm run build` passa.
- [ ] **Passo 5:** mostrar o diff, aguardar o OK e fazer o commit `refactor(front): configuracao por ambiente, formato de preco e props transitorias`.

### Tarefa 3: avisos na tela no lugar do `alert`

**Arquivos:**
- Criar: `src/hooks/toast.jsx`, `src/components/toast/index.jsx` e `styles.js`, `src/utils/errors.js`
- Modificar: `src/main.jsx`, `src/hooks/auth.jsx`, `src/pages/SignIn/index.jsx`, `src/pages/SignUp/index.jsx`

**Interfaces:**
- Produz:
  - `ToastProvider`, envolvendo o `AuthProvider` no `main.jsx`;
  - `useToast(): { success(message: string): void, error(message: string): void }`. Cada aviso some depois de 4 segundos e pode ser fechado no "x". O aviso usa `role="status"`, e o de erro usa `role="alert"`;
  - `getErrorMessage(error, fallback: string): string`, em `utils/errors.js`. Devolve `error.response.data.message` quando existir, "Não foi possível conectar ao servidor." quando não houver resposta, e o `fallback` nos outros casos.
- O visual usa as cores do `theme` atual (Fase 4 decide o resto).

- [ ] **Passo 1:** implementar o provider, o componente e o `getErrorMessage`.
- [ ] **Passo 2:** trocar os `alert` do login e do cadastro.
  - **Login:** a senha errada mostra "E-mail ou senha incorretos.".
  - **Cadastro:** campos vazios mostram "Preencha todos os campos.". O sucesso mostra "Conta criada! Faça login para continuar." e volta para o login. O e-mail repetido mostra a mensagem 409 do back.
  - **Botões:** "Entrar" e "Criar conta" ficam desabilitados enquanto a requisição roda, e o Enter envia o formulário.
- [ ] **Passo 3 (verificar no navegador):**
  - senha errada, cadastro vazio, e-mail repetido e cadastro válido, cada um mostrando o aviso certo;
  - com a API desligada, o login mostra "Não foi possível conectar ao servidor.";
  - nenhum `alert` aparece.
- [ ] **Passo 4:** mostrar o diff, aguardar o OK e fazer o commit `feat(front): avisos na tela no lugar de alert`.

### Tarefa 4: home por categoria

**Arquivos:**
- Criar: `src/hooks/useCategories.js`, `src/components/dishCard/index.jsx` (o card com a sua própria quantidade, tirado do `DishSlider`)
- Modificar: `src/pages/Home/index.jsx`, `src/components/swiper/index.jsx`, `src/components/select/index.jsx`

**Interfaces:**
- Consome: `GET /categories` (Tarefa 1), `formatPrice` e `photoUrl` (Tarefa 2), e `getErrorMessage` e `useToast` (Tarefa 3).
- Produz:
  - `useCategories(): { categories: {id, name}[], loading: boolean, error: string | null }`;
  - `CustomSelect({ value, onChange, categories })`, em que `value` é o `id` numérico e cada opção vem de `categories`.

- [ ] **Passo 1:** a home busca categorias e pratos ao mesmo tempo e monta uma seção por categoria que tenha pratos, na ordem do `id`.
  - **Carregando:** mostra "Carregando pratos...".
  - **Erro:** mostra a mensagem com um botão "Tentar de novo".
  - **Sem nenhum prato:** mostra "Nenhum prato cadastrado ainda.".
- [ ] **Passo 2:** o `DishSlider` passa a renderizar um `DishCard` por prato. Cada card tem o seu `useState` de quantidade, e o ícone de lápis do admin leva a `/dishes/update/:id`.
- [ ] **Passo 3:** o `CustomSelect` recebe as categorias por prop. Quem o usa (New e Update, na Tarefa 5) passa a enviar o `id`.
- [ ] **Passo 4 (verificar):**
  - as seções são "Refeições", "Sobremesas" e "Bebidas", com os pratos certos;
  - "+" num card não muda os outros;
  - o lápis abre a edição;
  - criar uma categoria sem pratos (via `node -e` com o Knex) não cria uma seção vazia. A categoria de teste é apagada depois;
  - com a API desligada, aparece o erro com "Tentar de novo".
- [ ] **Passo 5:** mostrar o diff, aguardar o OK e fazer o commit `fix(front): home por categoria da API e quantidade por card`.

### Tarefa 5: criar, ver, editar e excluir prato

**Arquivos:**
- Modificar: `src/pages/Dish/index.jsx`, `src/pages/New/index.jsx`, `src/pages/Update/index.jsx`, `src/pages/Update/styles.js`, `src/pages/New/styles.js`

**Interfaces:**
- Consome: `useCategories` e `CustomSelect` (Tarefa 4), `useToast` e `getErrorMessage` (Tarefa 3), e as respostas `POST /dishes` 201 e `PUT /dishes/:id` 200, com o prato (Fase 2).

- [ ] **Passo 1 (Dish):**
  - o botão "Editar prato" leva a `/dishes/update/:id`;
  - enquanto carrega, mostra "Carregando...";
  - um 404 mostra "Prato não encontrado." com o botão de voltar.
- [ ] **Passo 2 (New):**
  - a categoria é enviada pelo `id`;
  - campos faltando aparecem num aviso que diz quais faltam;
  - os erros da API aparecem com `getErrorMessage`;
  - o botão fica desabilitado enquanto envia;
  - no sucesso, mostra "Prato criado!" e abre `/dishes/<id do prato criado>`;
  - o nome do arquivo escolhido aparece no botão de imagem.
- [ ] **Passo 3 (Update):**
  - corrigir `const navigate = useNavigate()`;
  - preencher a categoria pelo `category_id`;
  - corrigir o rótulo para "Excluir prato";
  - o botão "salvar" fica desabilitado enquanto envia;
  - no sucesso, mostra "Prato atualizado!" e volta para o detalhe;
  - excluir pede confirmação, mostra "Prato excluído." e vai para `/`. O `window.confirm` continua até a Fase 4;
  - um 404 na carga mostra "Prato não encontrado.".
- [ ] **Passo 4 (layout quebrado):** a área de ingredientes de New e Update usa `flex-wrap: wrap` e largura flexível, sem `width: 364px`. Muitos ingredientes quebram a linha em vez de passar por cima do preço.
- [ ] **Passo 5 (verificar no navegador, como admin):**
  - criar uma bebida: ela aparece na seção "Bebidas" e a página do prato abre;
  - editar só o preço, sem tocar na categoria: salva, e a categoria continua a mesma;
  - trocar a foto: a nova aparece;
  - adicionar 8 ingredientes: eles quebram a linha;
  - excluir: volta para a home e o prato sumiu;
  - `/dishes/999` e `/dishes/update/999` mostram "Prato não encontrado.";
  - um duplo clique em "Criar prato" cria um prato só;
  - um arquivo de mais de 2 MB mostra a mensagem do back.
- [ ] **Passo 6:** mostrar o diff, aguardar o OK e fazer o commit `fix(front): criar, editar e excluir prato de ponta a ponta`.

### Tarefa 6: busca

**Arquivos:**
- Criar: `src/hooks/useDishSearch.js`
- Modificar: `src/components/header/index.jsx`, `src/pages/Menu/index.jsx`

**Interfaces:**
- Produz: `useDishSearch(term: string): { results: object[], loading: boolean, searched: boolean }`.
  - Espera 300 ms sem digitação antes de buscar.
  - Usa `api.get("/dishes", { params: { search } })`, que codifica a URL.
  - Ignora respostas de termos antigos, com uma flag `ignore` na limpeza do `useEffect`.
  - Um termo vazio limpa os resultados sem chamar a API.

- [ ] **Passo 1:** usar o hook no cabeçalho do desktop e no menu do celular.
  - **Sem resultado:** a lista mostra "Nenhum prato encontrado.".
  - **Ao escolher um resultado:** o campo é limpo.
  - **Logo do admin no desktop:** passa a levar a `/`.
- [ ] **Passo 2 (verificar):**
  - "camarão" e "açúcar" trazem os pratos certos;
  - "xyz" mostra "Nenhum prato encontrado.";
  - digitar "maca" rápido faz só uma requisição, que aparece no painel de rede;
  - escolher um resultado abre o prato e limpa o campo;
  - o logo do admin leva à home.
- [ ] **Passo 3:** mostrar o diff, aguardar o OK e fazer o commit `fix(front): busca com espera, codificacao e resultado vazio`.

### Tarefa 7: registro da fase

**Arquivos:**
- Criar: `docs/evolucao/fase-3-front.md` e capturas novas em `docs/evolucao/depois-fase-3/` (home, detalhe, edição e busca, no desktop)
- Atualizar: a nota do Vault `02 - Projetos/Portfolio/Reformulacao do Food Explorer.md`

- [ ] **Passo 1:** escrever o registro com:
  - uma tabela de antes e depois de cada bug, com o commit;
  - as capturas comparadas com as de `antes/`;
  - o que foi verificado e o que não foi.
- [ ] **Passo 2:** mostrar o texto, aguardar o OK e fazer o commit `docs: registro da fase 3 (front-end)`. Depois, atualizar e commitar a nota do Vault.

---

## Já resolvido em fases anteriores
- **Dados de exemplo** (nomes com " >" e ingredientes trocados): o roteiro lista esse item na Fase 3, mas o seed da Fase 1 (`3d151eb`, no back) já resolveu.

## Fora desta fase
- **Visual (Fase 4):**
  - a identidade visual (manter o layout da Rocketseat ou criar um próprio);
  - o layout do celular;
  - um modal de confirmação no lugar do `window.confirm`;
  - a acessibilidade completa.
- **Pedidos (Fase 6):** o carrinho, os pedidos e o botão de favorito.
- **Testes automatizados (Fase 5).**
