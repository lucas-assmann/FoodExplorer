import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  main {
    flex: 1;
    padding-bottom: 48px;
  }

  main a {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
  }
`;

export const Title = styled.h1`
  margin-bottom: 20px;
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(24px, 3vw, 32px);
  overflow-wrap: anywhere;
`;

// Filtros em pílula: o escolhido fica preenchido.
export const Filters = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;

  button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    height: 40px;
    padding: 0 16px;

    background: none;
    border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
    border-radius: 999px;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-size: 15px;
    font-weight: 500;
  }

  button:hover {
    border-color: ${({ theme }) => theme.COLORS.LIGHT_500};
    background-color: ${({ theme }) => theme.COLORS.DARK_900};
  }

  button span {
    min-width: 22px;
    padding: 0 6px;
    border-radius: 999px;
    background-color: ${({ theme }) => theme.COLORS.DARK_1000};
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-size: 13px;
    font-weight: 600;
  }

  button[aria-pressed="true"] {
    background-color: ${({ theme }) => theme.COLORS.LIGHT_100};
    border-color: ${({ theme }) => theme.COLORS.LIGHT_100};
    color: ${({ theme }) => theme.COLORS.DARK_100};
    font-weight: 600;
  }

  button[aria-pressed="true"] span {
    background-color: ${({ theme }) => theme.COLORS.DARK_100};
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
  }
`;

export const Summary = styled.p`
  margin: 16px 0 20px;
  color: ${({ theme }) => theme.COLORS.LIGHT_500};
  font-size: 14px;
`;

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 24px;
  list-style: none;
`;
