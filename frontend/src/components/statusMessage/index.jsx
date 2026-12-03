import styled from "styled-components";

// Mensagem de estado da tela: carregando, erro, não encontrado ou lista vazia.
export const StatusMessage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 48px 24px;

  color: ${({ theme }) => theme.COLORS.LIGHT_400};
  font-family: ${({ theme }) => theme.FONTS.ROBOTO.small_spaced.fontFamily};
  font-size: 16px;
  text-align: center;
`;
