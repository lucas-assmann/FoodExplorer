import styled, { css } from "styled-components";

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

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  list-style: none;
`;

export const OrderCard = styled.li`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 20px;

  background-color: ${({ theme }) => theme.COLORS.DARK_200};
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
  border-radius: 16px;
  color: ${({ theme }) => theme.COLORS.LIGHT_400};
  font-family: var(--font-text);
  font-size: 14px;
  line-height: 1.6;

  .top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 24px;
  }

  .code {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-size: 16px;
  }

  .customer {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
  }

  .items {
    overflow-wrap: anywhere;
  }

  .address {
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-size: 14px;
    overflow-wrap: anywhere;
  }

  .total strong {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
  }
`;

// Bolinha colorida antes do texto, como no Figma.
const statusColor = css`
  &::before {
    content: "";
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-right: 8px;
    border-radius: 50%;
    background-color: ${({ $status, theme }) => ({
      pendente: theme.COLORS.TOMATO_300,
      preparando: theme.COLORS.CARROT_100,
      entregue: theme.COLORS.MINT_100,
    })[$status] ?? theme.COLORS.LIGHT_500};
  }
`;

export const Status = styled.span`
  display: inline-flex;
  align-items: center;
  ${statusColor}
`;

export const StatusSelect = styled.select`
  height: 40px;
  padding: 0 14px;

  /* Pílula com o contorno na cor do status. */
  background-color: ${({ theme }) => theme.COLORS.DARK_900};
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  border: 1px solid ${({ $status, theme }) => ({
    pendente: theme.COLORS.TOMATO_300,
    preparando: theme.COLORS.CARROT_100,
    entregue: theme.COLORS.MINT_100,
  })[$status] ?? theme.COLORS.LIGHT_500};
  border-radius: 999px;
  font-family: var(--font-text);
  font-size: 14px;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: wait;
  }
`;
