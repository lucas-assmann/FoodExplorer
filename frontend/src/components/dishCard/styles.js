import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Container = styled.article`
  position: relative;
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px 20px;

  background-color: ${({ theme }) => theme.COLORS.DARK_200};
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_300};
  border-radius: 8px;
  text-align: center;

  .favorite {
    position: absolute;
    top: 12px;
    right: 12px;
  }

  .edit {
    position: absolute;
    top: 12px;
    right: 12px;
    display: flex;
    padding: 4px;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};

    svg {
      width: 24px;
      height: 24px;
    }
  }

  .open {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
  }

  /* Foto redonda e proporcional à largura do card. */
  img {
    width: 70%;
    max-width: 200px;
    aspect-ratio: 1;
    border-radius: 50%;
    object-fit: cover;
  }

  h3 {
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    font-size: 16px;
    line-height: 1.3;

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .description {
    display: none;
  }

  .price {
    margin-top: auto;
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-family: "Roboto", sans-serif;
    font-weight: 400;
    font-size: 18px;
  }

  .actions {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .include {
    width: 100%;
    height: 40px;
    padding: 0 16px;
    border: none;
    border-radius: 5px;
    background-color: ${({ theme }) => theme.COLORS.TOMATO_100};
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: "Poppins", sans-serif;
    font-size: 14px;
    font-weight: 500;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.MD}) {
    .description {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;

      color: ${({ theme }) => theme.COLORS.LIGHT_400};
      font-family: "Roboto", sans-serif;
      font-size: 14px;
      line-height: 1.5;
    }
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    padding: 32px 24px;

    h3 {
      font-size: 22px;
      font-weight: 700;
    }

    .price {
      font-size: 28px;
    }

    .actions {
      flex-direction: row;
      justify-content: center;
      gap: 16px;
    }

    .include {
      width: auto;
      height: 48px;
    }
  }
`;
