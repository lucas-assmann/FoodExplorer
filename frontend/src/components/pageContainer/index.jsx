import styled from "styled-components";

// Faixa central das páginas: até 1120px, com respiro lateral que acompanha a tela.
export const PageContainer = styled.main`
  width: 100%;
  max-width: 1120px;
  margin-inline: auto;
  padding-inline: clamp(16px, 4vw, 32px);
`;
