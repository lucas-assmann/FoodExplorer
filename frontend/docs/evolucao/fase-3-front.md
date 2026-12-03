# Fase 3: bugs e experiência no front-end

Registro de 2026-12-03. O plano está em [fase-3-front-plano.md](fase-3-front-plano.md) e o roteiro geral em [roteiro.md](roteiro.md).

Esta fase foi executada de uma vez, sem aprovação tarefa a tarefa, a pedido do proprietário. Esta nota explica o que cada tarefa fez, por quê e como foi verificada, para a revisão ser feita aqui.

## Resumo
Na versão original, vários fluxos do front pareciam funcionar, mas quebravam no uso real:
- **Edição:** editar um prato dava erro, porque a categoria não vinha preenchida.
- **Categorias:** criar uma bebida a colocava em sobremesas.
- **Navegação:** a tela de edição não saía do lugar depois de excluir.
- **Quantidade:** clicar em "+" num card mudava todos os cards.
- **Busca:** disparava uma requisição a cada tecla.
- **Avisos:** todos os erros eram `alert` do navegador.

A fase entrou em 7 commits: 1 no back (a rota de categorias) e 6 no front. Ela não trouxe dependências novas.

## As tarefas, uma a uma

### Tarefa 1: rota de categorias (back `66fe57f`)
- **O problema:** o front tinha as categorias fixas no código, e com os ids trocados.
- **O que mudou:** `GET /categories` (com login) responde `[{ id, name }]`. A home e o seletor de categoria passam a usar essa lista.
- **Verificação:** com token, a rota devolve as 3 categorias. Sem token, devolve 401 em JSON.

### Tarefa 2: configuração e utilitários (front `baaa620`)
- **O problema:**
  - a URL da API estava fixa em `localhost`;
  - o preço aparecia como "R$ 25.00" num lugar e "79,97" em outro;
  - a aba se chamava "Vite + React";
  - o rodapé dizia "© 2023";
  - o console mostrava avisos `isAdmin`/`isNew` a cada página.
- **O que mudou:**
  - a URL vem de `VITE_API_URL`, com `.env.example` commitado e `.env.local` fora do Git;
  - `utils/format.js` ganhou `formatPrice` (sempre "R$ 25,00") e `photoUrl`;
  - o título virou "Food Explorer" e o HTML ganhou `lang="pt-BR"`;
  - o rodapé mostra o ano atual;
  - as props do styled-components viraram transitórias (`$isAdmin`, `$isNew`);
  - saiu o `hooks/dishes.jsx`, que não era usado.
- **Verificação:** no navegador, os 8 preços aparecem no formato brasileiro, as fotos carregam, o título e o ano estão certos e o console não mostra aviso nenhum. O `npm run build` passa.

### Tarefa 3: avisos na tela (front `17cac80`)
- **O problema:** todo erro ou sucesso era um `alert()`, que trava a página. O login não tinha Enter nem trava de envio.
- **O que mudou:**
  - `ToastProvider`/`useToast` próprios, com `role="alert"` para erro e `role="status"` para sucesso. Cada aviso some em 4 segundos ou no "x";
  - `utils/errors.js` (`getErrorMessage`) mostra a mensagem da API ou "Não foi possível conectar ao servidor.";
  - o login e o cadastro viraram formulários de verdade, com Enter e botão desabilitado durante o envio.
- **Verificação**, cada caso com o aviso certo e nenhum `alert`:
  - login vazio;
  - senha errada;
  - cadastro vazio;
  - e-mail repetido (409 da API);
  - cadastro válido;
  - API desligada.

### Tarefa 4: home por categoria (front `244b7c2`)
- **O problema:**
  - a home filtrava `category_id` 1, 2 e 3 com títulos fixos, e a seção "Pratos Principais" mostrava sobremesas;
  - todos os cards de uma seção compartilhavam a mesma quantidade;
  - o `CustomSelect` usava chaves `pratos`/`bebidas`/`sobremesas` mapeadas para os ids errados.
- **O que mudou:**
  - a home monta uma seção por categoria da API que tenha pratos, com estados de carregando, erro com "Tentar de novo" e lista vazia;
  - o novo `DishCard` tem a sua própria quantidade, e o lápis do admin abre a edição;
  - o `CustomSelect` recebe as categorias da API e trabalha com o id;
  - saiu o `components/card`, que não era usado.
- **Verificação:**
  - as seções são Refeições, Sobremesas e Bebidas, com os pratos certos;
  - "+" num card não muda os outros;
  - uma categoria sem pratos, criada e apagada no teste, não gera seção vazia;
  - com a API desligada, aparece o erro, e o "Tentar de novo" recupera a home.

### Tarefa 5: criar, ver, editar e excluir prato (front `71038c4`)
- **O problema:**
  - o botão "Editar Prato" levava para a própria página;
  - a tela de edição usava `const { navigate } = useNavigate()`, então o "voltar" e o redirecionamento depois de excluir não funcionavam;
  - a categoria não vinha preenchida, então salvar sem escolher de novo dava 400;
  - o botão dizia "Exluir";
  - os ingredientes passavam por cima do campo de preço;
  - um prato inexistente mostrava uma tela vazia.
- **O que mudou:**
  - todos esses pontos foram corrigidos;
  - as páginas mostram "Carregando..." e "Prato não encontrado.";
  - criar abre o prato recém-criado, e salvar volta para o detalhe;
  - o botão de imagem mostra o nome do arquivo escolhido;
  - os ingredientes quebram a linha, e o Enter adiciona um ingrediente.
- **Um bug achado no próprio teste:**
  - **O que aconteceu:** um duplo clique em "Criar prato" criou **dois pratos**. O estado `saving` só muda no próximo render, então o segundo clique passava pela trava.
  - **A correção:** uma trava com `useRef`, que muda na hora.
  - **A confirmação:** um clique triplo cria um prato só.
- **Verificação**, como admin no navegador:
  - aviso com os campos faltando;
  - bebida criada aparecendo em "Bebidas";
  - edição só do preço mantendo a categoria;
  - troca de foto;
  - 8 ingredientes quebrando a linha, sem sobrepor o preço;
  - imagem de 3 MB mostrando "A imagem deve ter no máximo 2 MB.";
  - exclusão voltando para a home;
  - `/dishes/999` e `/dishes/update/999` mostrando "Prato não encontrado.".

### Tarefa 6: busca (front `83977a1`)
- **O problema:**
  - cada tecla disparava uma requisição, sem codificar o termo;
  - uma resposta antiga podia chegar depois e mostrar o resultado errado;
  - sem resultado, a lista simplesmente sumia;
  - o logo do admin no desktop levava ao menu do celular.
- **O que mudou:**
  - o hook `useDishSearch` espera 300 ms, codifica o termo com os `params` do Axios e descarta respostas antigas;
  - o cabeçalho e o menu do celular mostram "Nenhum prato encontrado." e limpam o campo ao escolher um prato;
  - o logo leva à home.
- **Verificação:**
  - digitar "maca" rápido fez **uma** requisição só;
  - "camarão" trouxe Spaguetti Gambe, e "açúcar" trouxe 3 pratos;
  - "xyz" e "50% & _" mostraram "Nenhum prato encontrado.";
  - escolher um resultado abre o prato e limpa o campo;
  - o menu do celular foi testado na largura 375.

## Antes e depois

| Tela | Antes | Depois |
|---|---|---|
| Home do admin | ![antes](antes/03-home-admin-desktop.png) | ![depois](depois-fase-3/03-home-admin-desktop.png) |
| Detalhe do prato | ![antes](antes/04-prato-admin-desktop.png) | ![depois](depois-fase-3/04-prato-admin-desktop.png) |
| Editar prato | ![antes](antes/05-editar-prato-desktop.png) | ![depois](depois-fase-3/05-editar-prato-desktop.png) |
| Home do cliente | ![antes](antes/09-home-cliente-desktop.png) | ![depois](depois-fase-3/09-home-cliente-desktop.png) |
| Prato (cliente) | ![antes](antes/10-prato-cliente-desktop.png) | ![depois](depois-fase-3/10-prato-cliente-desktop.png) |
| Busca por ingrediente | não existia | ![depois](depois-fase-3/11-busca-ingrediente-desktop.png) |

O que dá para ver nas capturas:
- as seções com os nomes certos;
- os preços em reais;
- os nomes sem " >";
- a categoria preenchida na edição;
- os ingredientes do Spaguetti corrigidos;
- o botão "Excluir prato";
- o rodapé com o ano atual.

O visual em si (cores, tipografia, layout) é o mesmo de antes, de propósito: ele é a Fase 4.

## O que não foi testado ou ficou para depois
- **Testes automatizados (Fase 5):** as verificações desta fase foram feitas à mão no navegador, com `eslint` sem erros e `npm run build` passando. O ESLint aponta 2 avisos de fast refresh em `hooks/auth.jsx` e `hooks/toast.jsx`, porque os arquivos exportam um componente e um hook juntos. O primeiro já existia, e o segundo segue o mesmo padrão.
- **Layout em telas menores (Fase 4):**
  - a página do prato fica mais larga que a tela em 1024 px;
  - os nomes longos de ingrediente aparecem cortados no campo da edição ("massa fresc").
- **Confirmação de exclusão (Fase 4):** continua com `window.confirm`. Na Fase 4, vira um modal.
- **Pedidos e favoritos (Fase 6):** "Incluir", "pedir", "(0) Pedidos" e o coração continuam sem função.
- **Tamanho da imagem do banner:** o build mostra que o `banner.svg` tem 1,3 MB. É candidato a otimização na Fase 4.
