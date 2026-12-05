import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

// Setas | cards | setas
export const Content = styled.div`
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) 32px;
  align-items: center;
  gap: 8px;

  .swiper {
    width: 100%;
  }

  /* Todos os cards com a mesma altura. */
  .swiper-slide {
    height: auto;
    display: flex;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    grid-template-columns: 40px minmax(0, 1fr) 40px;
    gap: 12px;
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
