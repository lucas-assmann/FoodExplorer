import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

// Faixa escura com a imagem "saindo" pela esquerda, como no layout original.
export const Banner = styled.section`
  position: relative;
  display: flex;
  align-items: center;

  height: clamp(120px, 24vw, 260px);
  margin-top: clamp(44px, 12vw, 164px);
  margin-bottom: clamp(40px, 6vw, 62px);

  border-radius: 3px;
  background-color: ${({ theme }) => theme.COLORS.DARK_700};

  > img {
    position: absolute;
    left: clamp(-70px, -5vw, -24px);
    bottom: 0;

    width: clamp(160px, 48%, 540px);
    height: auto;
    aspect-ratio: 191 / 149;
    object-fit: cover;
    object-position: top;
    pointer-events: none;
  }
`;

export const Content = styled.div`
  width: 56%;
  margin-left: auto;
  padding-right: clamp(12px, 4vw, 64px);

  h1 {
    font-family: var(--font-display);
    font-weight: 400;
    letter-spacing: -0.02em;
    font-size: clamp(18px, 3.6vw, 40px);
    line-height: 1.2;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
  }

  p {
    margin-top: 4px;
    font-family: var(--font-text);
    font-size: clamp(12px, 1.5vw, 16px);
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    width: 50%;
  }
`;

export const DishSliderWrapper = styled.section`
  margin-bottom: clamp(24px, 4vw, 48px);

  h2 {
    margin-bottom: 24px;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: var(--font-display);
    font-size: clamp(22px, 2.6vw, 30px);
    font-weight: 400;
  }
`;

export const RetryButton = styled.div`
  width: 216px;
`;
