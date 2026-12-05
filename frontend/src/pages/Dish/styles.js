import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

// Uma coluna no celular; foto à esquerda e informações à direita a partir de 1024px.
export const Content = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  margin-bottom: 48px;
  text-align: center;

  .image {
    width: min(264px, 70vw);
    flex-shrink: 0;
  }

  .image img {
    width: 100%;
    aspect-ratio: 1;
    border-radius: 50%;
    object-fit: cover;
  }

  .informations {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
  }

  h1 {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(32px, 4.5vw, 46px);
    line-height: 1.1;
    letter-spacing: -0.02em;
  }

  p {
    max-width: 52ch;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-family: var(--font-text);
    font-size: clamp(16px, 1.6vw, 18px);
    line-height: 1.6;
  }

  .edit {
    width: 100%;
    max-width: 316px;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    flex-direction: row;
    align-items: center;
    gap: 48px;
    margin-top: 24px;
    text-align: left;

    .image {
      width: min(390px, 36vw);
    }

    .informations {
      align-items: flex-start;
    }

    .edit {
      width: 160px;
    }
  }
`;

export const IngredientsSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;

  /* Pílulas com contorno. */
  span {
    padding: 5px 14px;
    border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
    border-radius: 999px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-family: var(--font-text);
    font-size: 14px;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    justify-content: flex-start;
  }
`;

export const Details = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  width: 100%;

  > button {
    flex: 1;
    max-width: 360px;
    height: 48px;
  }

  .desktop {
    display: none;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    justify-content: flex-start;
    gap: 32px;

    > button {
      flex: 0 0 auto;
      padding-inline: 28px;
    }

    .mobile {
      display: none;
    }

    .desktop {
      display: flex;
    }
  }
`;

// Carrossel "Mais em <categoria>", separado do prato por uma linha.
export const Related = styled.section`
  margin-bottom: 48px;
  padding-top: 32px;
  border-top: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
`;
