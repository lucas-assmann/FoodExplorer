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

  /* Movimento dos botões: ao passar o mouse, clareiam; ao pressionar,
     encolhem um pouco, como se afundassem. Os botões com contorno também
     ganham fundo no hover (nos estilos de cada um). */
  button, a {
    cursor: pointer;
    transition:
      transform 0.15s ease,
      filter 0.2s ease,
      background-color 0.2s ease,
      border-color 0.2s ease,
      color 0.2s ease;
  }

  button:hover:not(:disabled), a:hover {
    filter: brightness(1.2);
  }

  button:active:not(:disabled) {
    transform: scale(0.95);
    transition-duration: 0.06s;
  }

  @media (prefers-reduced-motion: reduce) {
    button, a {
      transition: none;
    }

    button:active:not(:disabled) {
      transform: none;
    }
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.COLORS.CAKE_200};
    outline-offset: 2px;
  }
`;
