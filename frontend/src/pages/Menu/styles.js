import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

export const Header = styled.header`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 48px clamp(16px, 6vw, 28px) 24px;
  background-color: ${({ theme }) => theme.COLORS.DARK_700};

  button {
    display: flex;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
  }

  svg {
    width: 28px;
    height: 28px;
  }

  p {
    font-family: var(--font-display);
    font-size: 24px;
  }
`;

export const Content = styled.main`
  width: 100%;
  max-width: 560px;
  margin: 36px auto;
  padding-inline: clamp(16px, 6vw, 28px);

  .search {
    position: relative;
  }

  /* Busca em pílula, como no cabeçalho do desktop. */
  .search .input-wrapper {
    border-radius: 999px;
    padding: 0 18px;
  }

  .options {
    display: flex;
    flex-direction: column;
    margin-top: 36px;
  }

  .options button {
    width: 100%;
    padding: 12px 10px;
    border-bottom: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 400;
    text-align: left;
  }
`;
