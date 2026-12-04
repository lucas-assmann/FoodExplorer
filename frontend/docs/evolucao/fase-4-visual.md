# Fase 4: visual e responsividade

Registro de 2026-12-03. O plano, com as decisões de design, está em [fase-4-visual-plano.md](fase-4-visual-plano.md).

A fase foi executada de uma vez, depois da aprovação do plano. Esta nota explica cada tarefa para a revisão ser feita aqui.

## Resumo
O proprietário quis manter a fidelidade visual ao layout do desafio, mas achava o resultado feio. As queixas eram:
- o modelo do celular;
- o carrossel;
- as fotos soltas nos cards;
- a tela de abrir o prato;
- a tela de incluir um prato;
- o coração que não funciona.

A fase manteve as cores, as fontes e a estrutura originais e reescreveu os estilos de todas as telas para serem fluidos. Hoje, nenhuma tela tem rolagem horizontal em 375, 768, 1024 e 1440 px. A fase entrou em 6 commits no front, sem dependências novas.

## As tarefas, uma a uma

### Tarefa 1: base responsiva (`b33c1d4`)
- **O problema:**
  - havia mais de 40 larguras fixas em pixels;
  - uma regra global reduzia a fonte de tudo para 12px no celular;
  - botões e campos tinham 316 px fixos.
- **O que mudou:**
  - `Button`, `Input`, `Textarea`, `Select` e `QuantityControl` passaram a ocupar a largura do contêiner;
  - o `PageContainer` (até 1120 px, com respiro lateral fluido) virou a faixa central das páginas;
  - o foco ficou visível em ciano;
  - saíram dois arquivos de imagem que não eram usados.
- **Verificação:** lint, build e as telas abrindo normalmente.

### Tarefa 2: cabeçalho, menu, rodapé, login e cadastro (`3c66c68`)
- **O problema:**
  - o cabeçalho tinha `padding` de 123 px e busca de 570 px;
  - a lista da busca era branca com texto preto;
  - os ícones clicáveis eram SVGs sem nome acessível;
  - o login e o cadastro tinham caixas de altura fixa.
- **O que mudou:**
  - **Cabeçalho:** fica dentro da faixa central, com a busca flexível e os ícones (menu, pedidos, sair) como botões com `aria-label`.
  - **Busca:** a lista de resultados (`SearchResults`) usa as cores do tema e mostra o preço.
  - **Celular:** o admin não vê mais o ícone de pedidos, que não faz sentido para ele.
  - **Rodapé:** empilhado no celular.
  - **Login e cadastro:** usam o mesmo layout, até 476 px.

### Tarefa 3: home, banner, carrossel e card (`3805d0a`)
- **O problema:**
  - o banner era um SVG de **1,3 MB** com um PNG embutido;
  - o carrossel mostrava as setas por cima dos cards;
  - a foto do card era um círculo de 88 px num card alto e vazio;
  - no celular, cabia um card estreito com espaço sobrando;
  - o coração não fazia nada.
- **O que mudou:**
  - **Banner:** convertido para WebP de **75 kB** pelo canvas do navegador, com a mesma imagem, espelhada e a 80% de opacidade como no SVG. Ele continua "saindo" da faixa, sem invadir o cabeçalho.
  - **Carrossel:** mostra **1 card no celular, 2 no tablet e 3 no desktop**. As setas próprias ficam fora dos cards e ficam inativas no começo, no fim e quando todos os pratos cabem na tela.
  - **Card:** a foto fica redonda e proporcional, todos os cards têm a mesma altura, o nome tem no máximo 2 linhas e a descrição 2 linhas a partir do tablet.
  - **Coração:** escondido até a Fase 6.
- **Bug achado no teste:**
  - **O que aconteceu:** as setas estavam desenhadas, mas não ligadas ao Swiper. Com `useRef`, as `refs` ainda são nulas na primeira renderização, e o módulo de navegação não recebia os botões.
  - **A correção:** os botões passaram a ser guardados em estado (callback ref).
  - **A confirmação:** a seta avança o carrossel.
- **Verificação:**
  - 1, 2 e 3 cards visíveis conforme a largura;
  - mesma altura em todos os cards;
  - um prato de nome longo, criado e apagado no teste, quebra em 2 linhas sem empurrar o preço;
  - a seção com 2 pratos mantém os cards em 1/3;
  - o banner não encosta no cabeçalho nem no texto.

### Tarefa 4: detalhe do prato (`12100c2`)
- **O problema:** a foto e o texto ficavam soltos, e a página era mais larga que a tela em 1024 px.
- **O que mudou:**
  - **Disposição:** uma coluna no celular e foto à esquerda com as informações à direita a partir de 1024 px;
  - **Foto:** redonda, de até 264 px ou 390 px, sem distorcer;
  - **Ingredientes:** em etiquetas que quebram a linha;
  - **Ações:** quantidade e "incluir" alinhados;
  - **Navegação:** o "voltar" volta para a página anterior.
- **Verificação:** as 4 larguras, como cliente e como admin, com um prato de 8 ingredientes e uma foto não quadrada, criado e apagado no teste.

### Tarefa 5: formulários de prato e modal (`d773ca0`)
- **O problema:**
  - o formulário tinha larguras fixas;
  - não havia prévia da foto;
  - os ingredientes apareciam cortados ("massa fresc");
  - a exclusão usava o `window.confirm` do navegador.
- **O que mudou:**
  - **Formulário:** grade fluida, com os estilos de Novo e Editar num lugar só;
  - **Foto:** o `PhotoField` mostra a prévia da foto escolhida ou da atual;
  - **Ingredientes:** etiquetas com o nome inteiro;
  - **Exclusão:** o `ConfirmDialog` substitui o `window.confirm`. Esc ou clicar fora cancela, o foco vai para "Cancelar" e volta ao botão de origem, e o fundo não rola;
  - **Botão de criar:** passou a se chamar "Salvar prato".
- **Bug achado no teste:** no desktop, o botão "Excluir prato" foi empurrado para fora da tela, porque os dois botões tinham largura de 100%. Foi corrigido no mesmo commit.
- **Verificação:**
  - a prévia aparece no novo e no editar;
  - as etiquetas aparecem inteiras;
  - o modal funciona com Esc, clique fora e foco, e cabe no celular;
  - criar um prato pelo formulário e excluí-lo pelo modal funciona de ponta a ponta (a API confirma o 404 depois).

### Tarefa 6: acessibilidade (`82026bc`)
- **O problema:**
  - os `<label>` dos campos não estavam ligados aos campos;
  - as etiquetas de ingrediente eram campos somente leitura, focáveis e sem nome;
  - os botões de quantidade não tinham nome;
  - quatro pares de cor ficavam abaixo de 4,5:1.
- **O que mudou:**
  - **Rótulos:** ligados aos campos com `useId`;
  - **Etiquetas:** viraram texto comum, e o botão "Remover \<ingrediente\>" continua focável;
  - **Quantidade:** os botões têm nome, e a quantidade é anunciada (`aria-live`).
- **Contraste**, em razão WCAG:

| Par | Antes | Depois |
|---|---|---|
| Placeholder sobre campo | 4,19 (LIGHT_500) | 10,56 a 11,53 (LIGHT_400) |
| Texto branco na etiqueta de ingrediente | 4,38 (LIGHT_600) | 7,31 (LIGHT_700) |
| Logo do rodapé | 2,63 (LIGHT_700) | 4,67 (LIGHT_500) |

- **Verificação**, numa varredura automática de 9 telas (visitante, cliente e admin):
  - nenhum elemento focável sem nome;
  - nenhuma imagem sem `alt`;
  - foco visível em todos os itens percorridos com Tab;
  - nenhuma rolagem horizontal nas 4 larguras.

## Antes e depois

| Tela | Antes | Depois |
|---|---|---|
| Login | ![](antes/01-login-desktop.png) | ![](depois-fase-4/01-login-desktop.png) |
| Home do admin | ![](antes/03-home-admin-desktop.png) | ![](depois-fase-4/03-home-admin-desktop.png) |
| Detalhe do prato | ![](antes/04-prato-admin-desktop.png) | ![](depois-fase-4/04-prato-admin-desktop.png) |
| Editar prato | ![](antes/05-editar-prato-desktop.png) | ![](depois-fase-4/05-editar-prato-desktop.png) |
| Novo prato | ![](antes/06-novo-prato-desktop.png) | ![](depois-fase-4/06-novo-prato-desktop.png) |
| Home no celular | ![](antes/07-home-admin-mobile.png) | ![](depois-fase-4/07-home-admin-mobile.png) |
| Menu no celular | ![](antes/08-menu-mobile.png) | ![](depois-fase-4/08-menu-mobile.png) |
| Home do cliente | ![](antes/09-home-cliente-desktop.png) | ![](depois-fase-4/09-home-cliente-desktop.png) |
| Prato (cliente) | ![](antes/10-prato-cliente-desktop.png) | ![](depois-fase-4/10-prato-cliente-desktop.png) |
| Modal de exclusão | não existia (`window.confirm`) | ![](depois-fase-4/12-modal-excluir-desktop.png) |
| Home do cliente no celular | — | ![](depois-fase-4/13-home-cliente-mobile.png) |
| Prato no celular | — | ![](depois-fase-4/14-prato-cliente-mobile.png) |

## Pontos para o proprietário revisar
- **Placeholder mais claro:** para passar no contraste, o placeholder passou a usar o mesmo cinza dos rótulos (LIGHT_400). Agora "Ex.: Salada Ceasar" quase parece um valor preenchido. Há duas saídas:
  - criar no tema um cinza intermediário só para placeholders, por exemplo um tom entre LIGHT_400 e LIGHT_500, com cerca de 7:1;
  - voltar ao LIGHT_500 do Figma, aceitando o 4,19:1.
- **"Salvar prato":** é o rótulo do Figma para o botão de criar. Antes estava "Criar prato".

## O que não foi testado ou ficou para depois
- **Testes automatizados (Fase 5):** as verificações desta fase foram feitas no navegador, com scripts do Playwright (rolagem, cards visíveis, alturas, foco e rótulos) e conferência visual das capturas.
- **Leitor de tela:** os rótulos e os `aria-*` foram conferidos pela árvore de acessibilidade, mas não com um leitor de tela de verdade (NVDA, VoiceOver).
- **Navegadores:** os testes foram no Chromium. A largura das etiquetas usa o atributo `size`, que funciona em todos os navegadores, e `field-sizing`, que é um refinamento só do Chrome.
- **Favoritos, carrinho e pedidos:** ficam para a Fase 6.
