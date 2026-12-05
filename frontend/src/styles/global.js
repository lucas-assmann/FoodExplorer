import { createGlobalStyle } from "styled-components";

// Fontes dentro do projeto (sem depender do Google Fonts).
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/figtree";

export default createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    font-size: 16px;
    --font-display: "Fraunces Variable", Georgia, serif;
    --font-text: "Figtree Variable", system-ui, sans-serif;
  }

  body {
    min-height: 100vh;
    background-color: ${({ theme }) => theme.COLORS.DARK_400};
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-text);
    font-size: 16px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  img {
    display: block;
    max-width: 100%;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  /* Botões e campos não herdam a fonte do body por padrão. */
  button, input, select, textarea {
    font-family: inherit;
  }

  button, a {
    cursor: pointer;
    transition: filter 0.2s;
  }

  button:hover:not(:disabled), a:hover {
    filter: brightness(0.9);
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.COLORS.CAKE_200};
    outline-offset: 2px;
  }
`;
