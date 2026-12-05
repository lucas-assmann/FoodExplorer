import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

// Altura fixa da linha do título, para as setas de fora saberem onde os
// cards começam.
const HEAD_HEIGHT = 48;
const HEAD_GAP = 20;

// A partir desta largura sobra margem para as setas fora do conteúdo
// (1120px de conteúdo + 2 × (40px de seta + 16px de folga) + respiro).
const WIDE = "1240px";

export const Content = styled.div`
  position: relative;

  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: ${HEAD_HEIGHT}px;
    margin-bottom: ${HEAD_GAP}px;
  }

  h2 {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: var(--font-display);
    font-size: clamp(22px, 2.6vw, 30px);
    font-weight: 400;
    line-height: 1.2;
  }

  .nav {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }

  /* Telas largas: as setas saem para a margem, na altura do meio dos cards. */
  @media (min-width: ${WIDE}) {
    .nav {
      position: absolute;
      top: ${HEAD_HEIGHT + HEAD_GAP}px;
      bottom: 0;
      left: -56px;
      right: -56px;
      z-index: 2;
      justify-content: space-between;
      align-items: center;
      pointer-events: none;
    }

    .nav button {
      pointer-events: auto;
    }
  }

  .swiper {
    width: 100%;
  }

  /* Todos os cards com a mesma altura. */
  .swiper-slide {
    height: auto;
    display: flex;
  }

`;

export const Arrow = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;

  /* Círculo com contorno, como o botão de voltar. */
  background: none;
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
  border-radius: 50%;
  color: ${({ theme }) => theme.COLORS.LIGHT_100};

  svg {
    width: 18px;
    height: 18px;
  }

  &:hover:not(.swiper-button-disabled) {
    border-color: ${({ theme }) => theme.COLORS.LIGHT_500};
    background-color: ${({ theme }) => theme.COLORS.DARK_900};
  }

  &.swiper-button-disabled,
  &.swiper-button-lock {
    opacity: 0.25;
    cursor: default;
    pointer-events: none;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    width: 40px;
    height: 40px;

    svg {
      width: 20px;
      height: 20px;
    }
  }
`;
