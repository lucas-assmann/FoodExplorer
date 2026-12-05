import styled from "styled-components";

export const Container = styled.div`
  background-color: ${({ theme }) => theme.COLORS.DARK_800};
  font-family: var(--font-text);
  border-radius: 999px;
  padding: 4px 8px;
  font-size: 14px;
`;