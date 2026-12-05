import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

// Foto num quadro, nome em Fraunces e, embaixo, preço, coração e "Incluir".
export const Container = styled.article`
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  padding: 12px;

  background-color: ${({ theme }) => theme.COLORS.DARK_700};
  border-radius: 24px;

  .photo {
    display: grid;
    place-items: center;
    padding: 16px;
    background-color: ${({ theme }) => theme.COLORS.DARK_200};
    border-radius: 16px;
  }

  .photo img {
    width: min(100%, 170px);
    aspect-ratio: 1;
    border-radius: 50%;
    object-fit: cover;
  }

  .body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 16px 8px 4px;
  }

  h3 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: 21px;
    line-height: 1.25;
    letter-spacing: -0.01em;
  }

  /* && vence a regra "main a" das páginas que pintam os links de ciano. */
  && h3 a {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .description {
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-size: 14px;
    line-height: 1.5;

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .buy {
    margin-top: auto;
    padding-top: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .price {
    margin-right: auto;
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-family: var(--font-text);
    font-weight: 600;
    font-size: 20px;
    white-space: nowrap;
  }

  .include {
    height: 42px;
    padding: 0 16px;
    border: none;
    border-radius: 999px;
    background-color: ${({ theme }) => theme.COLORS.TOMATO_100};
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-size: 14px;
    font-weight: 600;
  }

  .edit {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    background: none;
    border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
    border-radius: 50%;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};

    svg {
      width: 18px;
      height: 18px;
    }

    &:hover:not(:disabled) {
      border-color: ${({ theme }) => theme.COLORS.LIGHT_500};
      background-color: ${({ theme }) => theme.COLORS.DARK_900};
    }
  }

  /* A foto aproxima um pouco ao passar o mouse. */
  .photo img {
    transition: transform 0.3s ease;
  }

  .photo:hover img {
    transform: scale(1.04);
  }

  @media (prefers-reduced-motion: reduce) {
    .photo:hover img {
      transform: none;
    }
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    padding: 14px;
  }

  /* Com 3 cards por linha, o preço só cresce quando há espaço. */
  @media (min-width: ${DEVICE_BREAKPOINTS.XL}) {
    .price {
      font-size: 24px;
    }

    .include {
      padding: 0 18px;
    }
  }
`;
