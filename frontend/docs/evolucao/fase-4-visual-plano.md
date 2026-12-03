# Fase 4 (visual e responsividade): plano de implementação

> **Modo de execução:** o proprietário aprova este plano uma vez. Depois, o Claude executa todas as tarefas, com um commit por tarefa, e escreve um registro explicando cada uma no fim. Ele só para se algo sair do plano.

**Objetivo:** deixar o Food Explorer bonito e responsivo do celular ao desktop **sem perder a fidelidade visual ao layout original** do desafio.

**Arquitetura:** os estilos de cada tela são reescritos no lugar, com styled-components e o `theme` atual. Antes disso, entram algumas peças compartilhadas:
- um contêiner de página com largura máxima;
- breakpoints usados de forma consistente;
- componentes de formulário fluidos.

O carrossel continua com o Swiper, só com outra configuração.

**Stack:** React 19, styled-components 6, Swiper 11 e react-responsive. Sem dependências novas.

## Decisões de design (combinadas com o proprietário em 2026-12-03)
- **Direção A, "Rocketseat lapidado":** ficam as cores do `theme` (azul-escuro, vermelho tomate, preço em `CAKE_200`), a tipografia Poppins e Roboto e a estrutura de cabeçalho, banner, seções e rodapé. As direções B (identidade escura própria) e C (clara minimalista) foram descartadas para manter a fidelidade.
- **Responsividade de verdade:** nada de largura fixa em pixels nos blocos de layout. Os blocos usam `max-width` e larguras fluidas, e a verificação é feita em 375, 768, 1024 e 1440 px.
- **Carrossel mantido**, em todas as larguras:
  - **Cards visíveis:** 1 no celular (até 767 px), 2 no tablet (768 a 1023 px) e 3 no desktop (a partir de 1024 px);
  - **Setas:** sempre visíveis, **fora dos cards**, sem passar por cima da foto;
  - **No celular,** também dá para arrastar.
- **Card:** a foto fica redonda, como no Figma, e **proporcional ao card**: cerca de 70% da largura, com `aspect-ratio: 1` e `object-fit: cover`.
  - Abaixo da foto vêm o nome, a descrição limitada a 2 linhas, o preço e as ações.
  - Todos os cards têm a mesma altura, sem os vazios de hoje.
- **Coração escondido até a Fase 6:** os favoritos não existem no back, e um botão sem função piora a impressão.
- **Detalhe do prato redesenhado dentro do visual original:**
  - **Foto:** grande e proporcional;
  - **Ingredientes:** etiquetas que quebram a linha;
  - **Preço, quantidade e "incluir":** alinhados;
  - **Disposição:** empilhado no celular, foto à esquerda e informações à direita no desktop.
- **Novo e editar prato:**
  - formulário em grade fluida (1 coluna no celular e linhas como no Figma no desktop);
  - prévia da foto escolhida dentro do campo de imagem;
  - campos com a mesma altura;
  - etiquetas de ingrediente com o nome inteiro;
  - botões alinhados.
- **Modal de confirmação** no lugar do `window.confirm` ao excluir, com o mesmo visual. Ele usa `role="dialog"` e `aria-modal`, fecha com Esc e devolve o foco ao botão que o abriu.
- **Banner:** a mesma imagem, mas o PNG de 1000×1271 embutido no `banner.svg` (1,3 MB) é convertido para WebP com o canvas do navegador do app. A meta é ficar abaixo de 150 kB, sem ferramenta nova.

## Restrições globais
- A stack não muda e esta fase não adiciona dependências.
- O trabalho acontece na branch `reformulacao` do front, com um commit por tarefa e sem push.
- Os textos da tela ficam em português, com acentos.
- **Nenhuma rolagem horizontal** em 375, 768, 1024 e 1440 px: `document.documentElement.scrollWidth <= innerWidth` em todas as telas.
- Os pedidos continuam sem função (Fase 6): "incluir" e "Pedidos" permanecem visíveis, como no Figma.
- **Testes automatizados são da Fase 5:** a verificação é visual, no navegador, com `npx eslint src` sem erros novos e `npm run build` passando.

## Preparação da verificação
- **Contas:** as contas de teste da Fase 3 (`admin-fase3` e `cliente-fase3`, com as senhas no scratchpad), mais sessões injetadas no Playwright para as capturas.
- **Larguras:** as capturas de cada tarefa são feitas em 375, 768, 1024 e 1440 px.
- **Verificação de rolagem:** o comando de rolagem horizontal fica num script de verificação no scratchpad, reaproveitado em todas as tarefas.

## Pontos de atenção na revisão
1. **Nome de prato longo no card** (por exemplo, "Torradas de Parma com rúcula selvagem"): o nome quebra em até 2 linhas e não empurra o preço para fora do card (Tarefa 3).
2. **Categoria com 1 ou 2 pratos no desktop:** os cards não esticam até ocupar a linha inteira. Eles mantêm a largura de 1/3 e ficam alinhados à esquerda (Tarefa 3).
3. **Foto que não é quadrada:** fica recortada em círculo, sem distorcer, pelo `object-fit: cover` (Tarefas 3 e 4).
4. **Modal aberto no celular:** cabe na tela, e o fundo não rola (Tarefa 5).
5. **Teclado:** do cabeçalho ao "incluir", o foco aparece visível em todos os elementos clicáveis (Tarefa 7).

---

### Tarefa 1: base responsiva e componentes de formulário

**Arquivos:**
- Criar: `src/components/pageContainer/index.jsx`
- Modificar:
  - `src/styles/global.js`;
  - `src/components/button/styles.js`, `input/styles.js`, `textArea/styles.js`, `select/styles.js` e `quantityControl/styles.js`.
- Remover: `src/assets/dish.png` e `src/assets/Spaguetti.png`, que não são usados.

**Interfaces:**
- Produz `PageContainer`, um styled `main` com:
  - `width: 100%`;
  - `max-width: 1120px`;
  - `margin-inline: auto`;
  - `padding-inline: clamp(16px, 4vw, 32px)`.
- Os componentes `Button`, `Input`, `Textarea` e `CustomSelect` passam a ocupar `width: 100%` do contêiner pai. Quem precisar de outra largura define no pai.

- [ ] **Passo 1:** no `global.js`, remover a regra que reduz a fonte raiz para 12px no celular, porque ela encolhe todo o texto, inclusive os campos. Também incluir um `:focus-visible` com contorno `CAKE_200` e `img { max-width: 100%; display: block; }`.
- [ ] **Passo 2:** trocar as larguras fixas dos componentes de formulário por `width: 100%`, mantendo as alturas (56px no celular e 48px no desktop) e as cores atuais.
- [ ] **Passo 3 (verificar):** o login, o cadastro e o novo prato continuam funcionando, e os campos ocupam a largura do formulário. Rodar `npx eslint src` e `npm run build`.
- [ ] **Passo 4:** commit `style(front): base responsiva e componentes de formulario fluidos`.

### Tarefa 2: cabeçalho, menu do celular, rodapé, login e cadastro

**Arquivos:**
- Modificar: `src/components/header/index.jsx` e `styles.js`, `src/components/footer/styles.js`, `src/pages/Menu/styles.js`, `src/pages/SignIn/styles.js` e `src/pages/SignUp/styles.js`

- [ ] **Passo 1:**
  - **Cabeçalho:**
    - **Desktop:** os itens ficam em linha, dentro do `max-width` de 1120 px, com a busca flexível (`flex: 1`), e não mais 570 px fixos;
    - **Celular:** menu, logo e pedidos, com os ícones com `aria-label`;
    - **Busca:** a lista de resultados usa as cores do `theme` (fundo `DARK_900`, texto `LIGHT_300`), e não mais branco com texto preto.
  - **Rodapé:** em linha no desktop e empilhado no celular.
  - **Login e cadastro:** formulário com `max-width: 476px` e largura total no celular. O logo fica em cima no celular e ao lado no desktop, como hoje.
  - **Menu do celular:** com largura total.
- [ ] **Passo 2 (verificar):** as 4 larguras, sem rolagem horizontal, no login, no cadastro, na home (só o cabeçalho e o rodapé) e no menu.
- [ ] **Passo 3:** commit `style(front): cabecalho, menu, rodape, login e cadastro responsivos`.

### Tarefa 3: home (banner, carrossel e card)

**Arquivos:**
- Criar: `src/assets/banner.webp`
- Modificar:
  - `src/pages/Home/index.jsx` e `styles.js`;
  - `src/components/swiper/index.jsx` e `styles.js`;
  - `src/components/dishCard/index.jsx`, com estilos próprios em `src/components/dishCard/styles.js`, saindo do `swiper/styles.js`.
- Remover: `src/assets/banner.svg`, depois de conferir que o WebP tem a mesma imagem.

**Interfaces:**
- O `DishSlider({ dishes })` não muda de assinatura.
- As setas são botões próprios (`aria-label` "Pratos anteriores" e "Próximos pratos") ligados ao Swiper por `navigation={{ prevEl, nextEl }}`, fora da área dos slides.

- [ ] **Passo 1 (banner):** gerar o `banner.webp` com o canvas do navegador do app (largura de 600 px e qualidade 0,85) e usá-lo no lugar do SVG. O banner mantém a imagem saindo por cima da faixa no desktop e se encaixa sem cortar o texto no celular.
- [ ] **Passo 2 (carrossel):**
  - `breakpoints`: `0: 1`, `768: 2`, `1024: 3` cards, com `spaceBetween` de 16 a 24;
  - as setas ficam numa coluna de 40 px de cada lado;
  - as setas ficam desabilitadas no começo e no fim da lista.
- [ ] **Passo 3 (card):**
  - **Foto:** `width: 70%`, `aspect-ratio: 1`, `border-radius: 50%` e `object-fit: cover`;
  - **Nome e descrição:** o nome tem no máximo 2 linhas e a descrição usa `-webkit-line-clamp: 2`;
  - **Preço:** em `CAKE_200`;
  - **Ações:** a quantidade e o "incluir" ficam em linha no desktop e empilhados no celular;
  - **Altura:** `height: 100%`, com os slides esticados para todos os cards terem a mesma altura;
  - **Coração:** removido. O lápis do admin continua.
- [ ] **Passo 4 (verificar):**
  - as 4 larguras, com 1, 2 e 3 cards visíveis conforme a largura;
  - as setas não sobrepõem os cards;
  - sem rolagem horizontal;
  - um prato com nome longo, criado e apagado no teste, não quebra o card;
  - a seção Bebidas, com 2 pratos, mantém os cards em 1/3;
  - o `npm run build` mostra o banner abaixo de 150 kB.
- [ ] **Passo 5:** commit `style(front): home responsiva com carrossel e cards proporcionais`.

### Tarefa 4: detalhe do prato

**Arquivos:**
- Modificar: `src/pages/Dish/index.jsx` e `styles.js`

- [ ] **Passo 1:**
  - **Disposição:** uma coluna no celular (foto de até 264 px centralizada e textos centralizados) e duas colunas a partir de 1024 px (foto de até 390 px à esquerda e informações à direita);
  - **Elementos:** etiquetas de ingrediente com `flex-wrap` e linha de ações (quantidade e "incluir · R$") alinhada;
  - **Largura:** nenhuma largura fixa no bloco principal.
- [ ] **Passo 2 (verificar):** as 4 larguras, como cliente e como admin, sem rolagem horizontal, com um prato de 8 ingredientes e com uma foto não quadrada.
- [ ] **Passo 3:** commit `style(front): detalhe do prato responsivo`.

### Tarefa 5: novo e editar prato, e modal de confirmação

**Arquivos:**
- Criar: `src/components/confirmDialog/index.jsx` e `styles.js`
- Modificar:
  - `src/pages/New/index.jsx` e `styles.js`;
  - `src/pages/Update/index.jsx` e `styles.js`;
  - `src/components/ingredientsItem/styles.js`.

**Interfaces:**
- Produz `ConfirmDialog({ open, title, message, confirmLabel, onConfirm, onCancel, loading })`.
  - O fundo escurece e o modal usa `role="dialog"`, `aria-modal="true"` e `aria-labelledby`.
  - Esc ou clicar fora cancela, o foco vai para "Cancelar" ao abrir e volta ao botão de origem ao fechar.
  - Enquanto está aberto, o `body` fica com `overflow: hidden`.
- O `Update` troca o `window.confirm` pelo `ConfirmDialog`.

- [ ] **Passo 1 (formulário):**
  - **Grade:** `grid` com uma coluna no celular. A partir de 1024 px, as linhas ficam como no Figma: imagem, nome e categoria; ingredientes e preço; descrição; e os botões alinhados à direita.
  - **Campos:** todos com a mesma altura.
  - **Ingredientes:** as etiquetas usam `width: auto` com `min-width` e mostram o nome inteiro.
- [ ] **Passo 2 (prévia da foto):** o campo de imagem mostra uma miniatura redonda da foto escolhida, de um arquivo novo ou da foto atual na edição, ao lado do nome do arquivo.
- [ ] **Passo 3 (modal):** implementar o `ConfirmDialog` e usá-lo em "Excluir prato".
- [ ] **Passo 4 (verificar):**
  - as 4 larguras, sem rolagem horizontal;
  - criar um prato com prévia da foto e editar com a foto atual na prévia;
  - "massa fresca" aparece inteira;
  - o modal: Esc cancela, clicar fora cancela e "Excluir" exclui e volta para a home;
  - no celular, o modal cabe na tela.
- [ ] **Passo 5:** commit `style(front): formularios de prato responsivos e modal de confirmacao`.

### Tarefa 6: acessibilidade e revisão geral

**Arquivos:** os que precisarem, a partir da varredura abaixo.

- [ ] **Passo 1:** percorrer todas as telas pelo teclado (Tab, Shift+Tab, Enter e Esc), conferindo:
  - o foco visível em tudo que é clicável;
  - que os ícones clicáveis (menu, sair, pedidos, lápis, setas) são `button` com `aria-label`, e não `svg` com `onClick`;
  - que as imagens decorativas usam `alt=""` e as fotos de prato usam `alt` com o nome.
- [ ] **Passo 2 (contraste):** calcular a razão de contraste dos pares de texto usados (`LIGHT_400`/`LIGHT_500` sobre `DARK_400`/`DARK_900` e `CAKE_200` sobre o card). Qualquer par abaixo de 4,5:1 em texto normal troca para o tom vizinho do `theme`.
- [ ] **Passo 3 (verificar):** repetir a verificação de rolagem horizontal nas 4 larguras em todas as telas.
- [ ] **Passo 4:** commit `fix(front): acessibilidade de teclado, rotulos e contraste`.

### Tarefa 7: registro da fase

**Arquivos:**
- Criar: `docs/evolucao/fase-4-visual.md` e capturas em `docs/evolucao/depois-fase-4/`:
  - login, home, detalhe, novo prato e modal no desktop (1440 px);
  - home, detalhe e menu no celular (375 px).
- Atualizar: a nota do Vault `02 - Projetos/Portfolio/Reformulacao do Food Explorer.md`

- [ ] **Passo 1:** escrever o registro explicando cada tarefa (problema, o que mudou e verificação), com uma tabela de antes e depois que inclui as capturas de celular (`antes/07-home-admin-mobile.png` e `antes/08-menu-mobile.png`).
- [ ] **Passo 2:** commit `docs: registro da fase 4 (visual e responsividade)`. Depois, atualizar e commitar a nota do Vault.

---

## Fora desta fase
- **Favoritos (coração), carrinho e pedidos:** ficam para a Fase 6.
- **Testes automatizados:** ficam para a Fase 5.
- **Tema claro e identidade visual própria:** foram descartados nesta decisão.
