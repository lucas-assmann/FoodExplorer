# Food Explorer: front-end

A aplicação web do [Food Explorer](../README.md), feita em React.

**No ar:** https://foodexplorer-front-end-rocket.netlify.app

![Home no desktop](../docs/capturas/home-desktop.png)

## Tecnologias
- **React 19** e **Vite**;
- **React Router** para as rotas, separadas para visitante, cliente e admin;
- **styled-components**, com tema próprio e as fontes Fraunces e Figtree;
- **Axios** para falar com a [API](../backend/README.md);
- **Swiper** nos carrosséis do cardápio;
- **ESLint**.

## Como rodar
A API precisa estar rodando. O [README do back-end](../backend/README.md) explica como.

```bash
npm install
cp .env.example .env.local   # VITE_API_URL=http://localhost:3000
npm run dev                  # http://localhost:5173
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o site em modo de desenvolvimento. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run preview` | Serve o build localmente. |
| `npm run lint` | Roda o ESLint. |

## Telas
- **Visitante:** login e cadastro.
- **Cliente:**
  - cardápio por categoria;
  - busca por nome ou ingrediente;
  - página do prato e favoritos;
  - sacola, carrinho com endereço de entrega e pagamento simulado com PIX ou cartão;
  - histórico de pedidos e perfil.
- **Admin:**
  - cardápio e busca;
  - criação, edição e exclusão de pratos;
  - pedidos, com a mudança de status.

O site funciona no desktop e no celular. Os avisos aparecem na própria tela, e cada lista tem estado de carregamento, de vazio e de erro. Quando o token expira, o usuário volta para o login.

Quando uma chamada à API passa de 3 segundos, aparece no rodapé o aviso "O servidor de demonstração está acordando". Ele cobre o tempo que o plano gratuito do Render leva para acordar.

## Organização
```
src/
├── pages/        # uma pasta por tela
├── components/   # componentes reutilizáveis (cabeçalho, card do prato, sacola...)
├── routes/       # rotas de visitante, cliente e admin
├── hooks/        # autenticação, sacola e favoritos
├── providers/
├── services/     # Axios: endereço da API, token e aviso de servidor acordando
├── styles/       # tema e estilos globais
└── utils/        # formatação de preço e outras funções
```

## Deploy
O site está no Netlify. A configuração está em [`netlify.toml`](netlify.toml), com o build e o redirecionamento das rotas para o `index.html`. No painel, a pasta base é `frontend`, e a variável `VITE_API_URL` aponta para a API no Render. Como essa variável entra no build, mudar o valor exige um deploy novo.
