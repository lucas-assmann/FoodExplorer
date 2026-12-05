import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

// Painel com os macarons "saindo" pela esquerda, como no layout original,
// com cantos arredondados e contorno fino (Fase 7, opção B do banner).
// No celular o painel fica mais alto, para o texto não ficar espremido.
export const Banner = styled.section`
  position: relative;
  display: flex;
  align-items: center;

  height: clamp(176px, 26vw, 280px);
  margin-top: clamp(56px, 12vw, 140px);
  margin-bottom: clamp(40px, 6vw, 62px);

  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
  border-radius: clamp(18px, 2vw, 24px);
  background-color: ${({ theme }) => theme.COLORS.DARK_700};

  > img {
    position: absolute;
    left: clamp(-24px, -2vw, -12px);
    bottom: 0;

    width: clamp(170px, 46%, 540px);
    height: auto;
    aspect-ratio: 191 / 149;
    object-fit: cover;
    object-position: top;
    pointer-events: none;
  }
`;

export const Content = styled.div`
  width: 52%;
  margin-left: auto;
  padding-right: clamp(14px, 4vw, 56px);

  h1 {
    font-family: var(--font-display);
    font-weight: 400;
    letter-spacing: -0.02em;
    font-size: clamp(26px, 4.4vw, 56px);
    line-height: 1.05;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
  }

  p {
    margin-top: clamp(6px, 1vw, 10px);
    font-family: var(--font-text);
    font-size: clamp(13px, 1.4vw, 17px);
    line-height: 1.4;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    width: 50%;
  }
`;

export const DishSliderWrapper = styled.section`
  margin-bottom: clamp(24px, 4vw, 48px);
`;

export const RetryButton = styled.div`
  width: 216px;
`;

// Aviso de aniversário, acima do banner.
export const BirthdayNotice = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 24px 0 0;
  padding: 14px 20px;

  border: 1px solid ${({ theme }) => theme.COLORS.CAKE_200};
  border-radius: 16px;
  background-color: ${({ theme }) => theme.COLORS.DARK_700};
  color: ${({ theme }) => theme.COLORS.LIGHT_300};

  .cake {
    font-size: 26px;
    line-height: 1;
  }

  strong {
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 18px;
  }
`;
