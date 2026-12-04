import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

export const Back = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 36px 0 16px;

  background: none;
  border: none;
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  font-family: "Poppins", sans-serif;
  font-size: 24px;
  font-weight: 500;

  svg {
    width: 28px;
    height: 28px;
  }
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
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    font-size: clamp(27px, 4vw, 40px);
    line-height: 1.2;
  }

  p {
    max-width: 640px;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: "Poppins", sans-serif;
    font-weight: 300;
    font-size: clamp(16px, 2vw, 24px);
    line-height: 1.4;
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
  gap: 12px 16px;

  span {
    padding: 4px 10px;
    border-radius: 5px;
    background-color: ${({ theme }) => theme.COLORS.DARK_1000};
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: "Poppins", sans-serif;
    font-size: 14px;
    font-weight: 500;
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
    max-width: 240px;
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
    }

    .mobile {
      display: none;
    }

    .desktop {
      display: flex;
    }
  }
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};

    svg {
      width: 24px;
      height: 24px;
    }
  }

  span {
    min-width: 28px;
    text-align: center;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: "Roboto", sans-serif;
    font-weight: 700;
    font-size: 22px;
  }
`;
