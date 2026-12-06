import styled from "styled-components";

export const Container = styled.button`
  background: none;
  color: ${({ theme }) => theme.COLORS.LIGHT_100};
  font-family: var(--font-text);
  border: none;
`;