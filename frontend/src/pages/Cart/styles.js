import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  main {
    flex: 1;
    padding-bottom: 48px;
  }

  /* Só os links do conteúdo: o cabeçalho tem as próprias cores. */
  main a {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
  }
`;

export const Title = styled.h1`
  margin-bottom: 24px;
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  font-family: "Poppins", sans-serif;
  font-weight: 500;
  font-size: clamp(24px, 3vw, 32px);
`;

export const Notice = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 24px;
  padding: 16px;

  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  background-color: ${({ theme }) => theme.COLORS.DARK_800};
  border-left: 4px solid ${({ theme }) => theme.COLORS.CARROT_100};
  border-radius: 8px;
  font-family: "Roboto", sans-serif;
`;

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  list-style: none;
`;

// Foto, nome e preço; quantidade e lixeira na linha de baixo no celular.
export const Item = styled.li`
  display: grid;
  grid-template-columns: 72px 1fr auto;
  grid-template-areas:
    "photo info remove"
    "photo quantity quantity";
  align-items: center;
  gap: 8px 16px;
  padding: 16px;

  background-color: ${({ theme }) => theme.COLORS.DARK_200};
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_300};
  border-radius: 8px;

  img {
    grid-area: photo;
    width: 72px;
    aspect-ratio: 1;
    border-radius: 50%;
    object-fit: cover;
  }

  .info {
    grid-area: info;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;

    a {
      color: ${({ theme }) => theme.COLORS.LIGHT_300};
      font-family: "Poppins", sans-serif;
      font-weight: 500;
      font-size: 18px;
      overflow-wrap: anywhere;
    }
  }

  .price {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-family: "Roboto", sans-serif;
  }

  .quantity {
    grid-area: quantity;
    justify-self: start;
  }

  .remove {
    grid-area: remove;
    display: flex;
    padding: 8px;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.TOMATO_400};

    svg {
      width: 22px;
      height: 22px;
    }
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.MD}) {
    grid-template-columns: 72px 1fr auto auto;
    grid-template-areas: "photo info quantity remove";

    .quantity {
      justify-self: end;
    }
  }
`;

export const Summary = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 24px;

  p {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: "Poppins", sans-serif;
    font-size: 20px;
  }

  strong {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.MD}) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;

    button {
      max-width: 216px;
    }
  }
`;

// Celular: uma etapa por vez ($step). Desktop: pedido e pagamento lado a lado.
export const Columns = styled.div`
  section.order {
    display: ${({ $step }) => ($step === "order" ? "block" : "none")};
  }

  section.payment {
    display: ${({ $step }) => ($step === "payment" ? "flex" : "none")};
    flex-direction: column;
    gap: 16px;
  }

  .back-to-order {
    align-self: flex-start;
    padding: 0;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-family: "Roboto", sans-serif;
    font-size: 16px;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    display: grid;
    grid-template-columns: 1fr minmax(360px, 480px);
    align-items: start;
    gap: 64px;

    section.order {
      display: block;
    }

    section.payment {
      display: flex;
      gap: 0;
    }

    .next,
    .back-to-order {
      display: none;
    }
  }
`;

export const Approved = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 48px 0;
  text-align: center;

  > svg {
    width: 96px;
    height: 96px;
    color: ${({ theme }) => theme.COLORS.MINT_100};
  }

  h1 {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    font-size: clamp(24px, 3vw, 32px);
  }

  p {
    max-width: 480px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-family: "Roboto", sans-serif;
    font-size: 18px;
  }
`;
