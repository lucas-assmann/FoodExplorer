import styled from "styled-components";

// Etiqueta de ingrediente (cinza) ou campo de adicionar (tracejado).
// A largura acompanha o texto, então o nome aparece inteiro.
export const Container = styled.div`
  display: inline-flex;
  align-items: center;
  height: 32px;
  max-width: 100%;
  padding: 0 8px 0 14px;

  background-color: ${({ theme, $isNew }) => ($isNew ? "transparent" : theme.COLORS.LIGHT_700)};
  border: ${({ theme, $isNew }) => ($isNew ? `1px dashed ${theme.COLORS.LIGHT_500}` : "none")};
  border-radius: 8px;

  > .label {
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: "Roboto", sans-serif;
    font-size: 16px;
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
    font-family: "Roboto", sans-serif;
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
