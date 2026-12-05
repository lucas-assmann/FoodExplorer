import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  main {
    flex: 1;
    padding-bottom: 64px;
  }
`;

// Coluna central, no mesmo espírito do comprovante.
export const Layout = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 760px;
  margin: 8px auto 0;
`;

// Cartão de identidade: avatar com as iniciais, nome, e-mail e endereço atual.
export const Identity = styled.section`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 8px 4px 16px;

  .avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 72px;
    height: 72px;

    border: 2px solid ${({ theme }) => theme.COLORS.CAKE_200};
    border-radius: 50%;
    background-color: ${({ theme }) => theme.COLORS.DARK_900};
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-family: var(--font-display);
    font-size: 26px;
    font-weight: 500;
  }

  > div {
    min-width: 0;
  }

  h1 {
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(26px, 4vw, 36px);
    line-height: 1.15;
    overflow-wrap: anywhere;
  }

  .email {
    margin-top: 2px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    overflow-wrap: anywhere;
  }

  .delivery {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    margin-top: 8px;
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-size: 14px;
    overflow-wrap: anywhere;
  }

  .delivery svg {
    flex-shrink: 0;
    margin-top: 3px;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.MD}) {
    gap: 24px;

    .avatar {
      width: 96px;
      height: 96px;
      font-size: 34px;
    }
  }
`;

export const Panel = styled.section`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px 20px;

  background-color: ${({ theme }) => theme.COLORS.DARK_700};
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
  border-radius: 24px;

  header h2 {
    display: flex;
    align-items: center;
    gap: 10px;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-display);
    font-weight: 400;
    font-size: 22px;
  }

  header h2 svg {
    width: 20px;
    height: 20px;
    color: ${({ theme }) => theme.COLORS.CAKE_200};
  }

  header p {
    margin-top: 6px;
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-size: 14px;
  }

  /* Campos mais escuros que o painel, para destacar. */
  .input-wrapper {
    background-color: ${({ theme }) => theme.COLORS.DARK_900};
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.MD}) {
    padding: 32px;
  }
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;

  button {
    width: 100%;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.MD}) {
    button {
      width: auto;
      min-width: 240px;
      padding: 0 32px;
    }
  }
`;
