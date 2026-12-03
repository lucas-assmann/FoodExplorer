import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

// Ocupa a largura do contêiner; quem precisar de outra largura define no pai.
export const Container = styled.button`
  width: 100%;
  height: 56px;
  padding: 0 24px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  background-color: ${({ theme }) => theme.COLORS.TOMATO_100};
  color: ${({ theme }) => theme.COLORS.LIGHT_100};
  font-family: ${({ theme }) => theme.FONTS.POPPINS[100].fontFamily};
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;

  border: 0;
  border-radius: 5px;

  &:disabled {
    filter: grayscale(0.7) brightness(1.3);
    cursor: not-allowed;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    height: 48px;
  }
`;
