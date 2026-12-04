import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

// Estilos do formulário de prato, compartilhados por Novo e Editar (pages/Update/styles.js).
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 54px;

  h1 {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: "Poppins", sans-serif;
    font-size: clamp(28px, 3vw, 32px);
    font-weight: 500;
  }

  .line-one,
  .line-two {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .actions {
    display: flex;
    gap: 32px;
  }

  .actions > button {
    flex: 1;
  }

  .actions .secondary {
    background-color: ${({ theme }) => theme.COLORS.DARK_800};
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    gap: 32px;

    .line-one {
      grid-template-columns: 230px minmax(0, 1fr) 364px;
      align-items: end;
      gap: 32px;
    }

    .line-two {
      grid-template-columns: minmax(0, 1fr) 250px;
      align-items: end;
      gap: 32px;
    }

    .actions {
      justify-content: flex-end;
    }

    .actions > button {
      flex: 0 0 auto;
      width: auto;
      min-width: 172px;
    }
  }
`;

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;

  > label {
    margin-bottom: 8px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-family: "Roboto", sans-serif;
    font-size: 16px;
  }
`;

// Etiquetas de ingrediente: quebram a linha em vez de vazar por cima do preço.
export const IngredientsTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  min-height: 48px;
  padding: 8px;

  background-color: ${({ theme }) => theme.COLORS.DARK_800};
  border-radius: 8px;
`;
