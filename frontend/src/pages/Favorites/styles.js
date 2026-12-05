import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  main {
    flex: 1;
    padding-bottom: 48px;
  }

  /* Só os links do conteúdo: o cabeçalho tem as próprias cores. */
  main a {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
  }
`;

export const Title = styled.h1`
  margin-bottom: 24px;
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(24px, 3vw, 32px);
`;

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 24px;
  list-style: none;
`;
