import styled from "styled-components";

// Campo em pílula; a prévia dos resultados abre logo abaixo.
export const Form = styled.form`
  position: relative;
  flex: 1;
  min-width: 0;

  display: flex;
  align-items: center;
  gap: 12px;
  height: 46px;
  padding: 0 18px;

  background-color: ${({ theme }) => theme.COLORS.DARK_900};
  border-radius: 999px;

  &:focus-within {
    outline: 2px solid ${({ theme }) => theme.COLORS.LIGHT_500};
  }

  > svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
  }

  input {
    flex: 1;
    min-width: 0;
    height: 100%;
    background: none;
    border: none;
    outline: none;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-text);
    font-size: 15px;
  }

  input::placeholder {
    color: ${({ theme }) => theme.COLORS.LIGHT_450};
  }
`;
