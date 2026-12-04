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
  font-family: "Poppins", sans-serif;
  font-weight: 500;
  font-size: clamp(24px, 3vw, 32px);
`;

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px 32px;
  list-style: none;
`;

export const Card = styled.li`
  display: flex;
  align-items: center;
  gap: 16px;

  img {
    width: 72px;
    aspect-ratio: 1;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
  }

  div {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    min-width: 0;
  }

  div a {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    font-size: 18px;
    overflow-wrap: anywhere;
  }

  button {
    padding: 0;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.TOMATO_400};
    font-family: "Roboto", sans-serif;
    font-size: 12px;
  }
`;
