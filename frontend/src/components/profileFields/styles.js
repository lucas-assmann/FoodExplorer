import styled from "styled-components";

export const Fieldset = styled.fieldset`
  border: none;
  min-width: 0;

  > legend {
    margin-bottom: 16px;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-size: 15px;
    font-weight: 600;
  }

  input[type="date"] {
    color-scheme: dark;
  }
`;

// 4 colunas: CEP e telefone ocupam 2; rua 3 + número 1; cidade 3 + UF 1.
// Em telas estreitas, tudo empilha, menos número e UF ao lado do vizinho.
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px 16px;

  .span-1 { grid-column: span 1; }
  .span-2 { grid-column: span 2; }
  .span-3 { grid-column: span 3; }

  @media (max-width: 520px) {
    .span-2 { grid-column: span 4; }
  }
`;
