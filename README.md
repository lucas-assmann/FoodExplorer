# Food Explorer

Cardápio digital de um restaurante, com pedidos, favoritos e pagamento simulado. Nasceu como projeto final da Formação Explorer, da Rocketseat, em 2025. Em dezembro de 2026, ganhou uma reformulação completa, com a mesma stack.

**Site no ar:** https://foodexplorer-front-end-rocket.netlify.app

> A API roda no plano gratuito do Render e dorme depois de uns 15 minutos sem uso. Ao acordar, ela pode levar até 1 minuto para responder, e o site mostra um aviso enquanto isso. Também é uma demonstração: cada vez que acorda, os dados voltam ao padrão, com os 8 pratos de exemplo. Para testar, crie uma conta na tela de cadastro.

![Home no desktop](docs/capturas/home-desktop.png)

| Prato | Carrinho e pagamento | Celular |
|---|---|---|
| ![Página do prato](docs/capturas/prato-desktop.png) | ![Carrinho com endereço e PIX](docs/capturas/carrinho-desktop.png) | ![Home no celular](docs/capturas/home-celular.png) |

## O que dá para fazer
**Como cliente:**
- ver o cardápio por categoria e buscar pratos por nome ou ingrediente;
- favoritar pratos;
- montar o pedido na sacola, informar o endereço de entrega e pagar com PIX ou cartão. O pagamento é simulado, e nada é cobrado;
- acompanhar o histórico de pedidos e o status de cada um: pendente, preparando ou entregue;
- editar os dados do perfil.

**Como admin:**
- criar, editar e excluir pratos, com foto e ingredientes;
- atualizar o status dos pedidos.

## Tecnologias
- **Back-end:** Node.js, Express, Knex, SQLite, JWT, Multer e bcrypt. Testes com Jest e Supertest.
- **Front-end:** React, Vite, React Router, styled-components, Axios e Swiper.
- **Hospedagem:** Render (API) e Netlify (site).

## Estrutura
- [`backend/`](backend): a API. O [README do back-end](backend/README.md) explica como rodar e lista as variáveis de ambiente e as rotas.
- [`frontend/`](frontend): a aplicação web. O [README do front-end](frontend/README.md) explica como rodar.
- [`docs/capturas/`](docs/capturas): as telas acima.

## Rodando localmente
Você precisa do Node.js 24.

```bash
git clone https://github.com/lucas-assmann/FoodExplorer.git
cd FoodExplorer

# API, em http://localhost:3000
cd backend
npm install
cp .env.example .env   # preencha AUTH_SECRET e a conta de admin
npm run migrate
npm run seed
npm run dev

# Em outro terminal: o site, em http://localhost:5173
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

## A reformulação
A versão original, de junho de 2025, está na tag [`v1-original`](https://github.com/lucas-assmann/FoodExplorer/tree/v1-original). A reformulação foi feita em fases, sem trocar a stack:
1. **Segurança:** segredo do JWT obrigatório, senha fora das respostas, validação das entradas, upload restrito a imagens e dependências atualizadas.
2. **Bugs do back-end:** fotos, prato inexistente, busca por ingrediente, códigos de erro e ordem das migrations.
3. **Bugs e experiência do front-end:** edição de pratos, categorias vindas da API, preços no formato brasileiro, avisos na tela e estados de carregamento.
4. **Visual e acessibilidade:** responsividade no celular, foco visível, contraste e rótulos.
5. **Qualidade:** ESLint, testes automatizados no back-end e separação em services e repositories.
6. **Funcionalidades:** sacola, pedidos, favoritos, perfil e pagamento simulado.
7. **Visual dos componentes:** tipografia e componentes redesenhados.
8. **Deploy:** demonstração que se recria a cada início e aviso de servidor acordando.

Até dezembro de 2026, o back-end e o front-end ficavam em repositórios separados. O histórico dos dois foi trazido para cá.

## Autor
Feito por [Lucas Assmann](https://github.com/lucas-assmann).
