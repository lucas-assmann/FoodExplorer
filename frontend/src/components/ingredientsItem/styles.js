import styled from "styled-components";

// Etiqueta de ingrediente (pílula com contorno, como na página do prato)
// ou campo de adicionar (tracejado).
// A largura acompanha o texto, então o nome aparece inteiro.
export const Container = styled.div`
  display: inline-flex;
  align-items: center;
  height: 32px;
  max-width: 100%;
  padding: 0 8px 0 14px;

  background-color: transparent;
  border: 1px ${({ $isNew }) => ($isNew ? "dashed" : "solid")} ${({ theme }) => theme.COLORS.LIGHT_600};
  border-radius: 999px;

  > .label {
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-text);
    font-size: 15px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  > input {
    field-sizing: content;
    min-width: 6ch;
    max-width: 24ch;
    height: 100%;

    background: transparent;
    border: 0;
    outline: none;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-text);
    font-size: 16px;

    &::placeholder {
      color: ${({ theme }) => theme.COLORS.LIGHT_450};
    }
  }

  > button {
    display: flex;
    margin-left: 6px;
    padding: 2px;
    background: none;
    border: none;
  }

  .button-delete {
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
  }

  .button-add {
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
  }

  &:focus-within {
    outline: 2px solid ${({ theme }) => theme.COLORS.CAKE_200};
  }
`;
