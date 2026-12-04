import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Container = styled.footer`
  width: 100%;
  margin-top: auto;
  background-color: ${({ theme }) => theme.COLORS.DARK_700};
`;

export const Main = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  max-width: 1120px;
  margin-inline: auto;
  padding: 24px clamp(16px, 4vw, 32px);

  span {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-family: "Roboto", sans-serif;
    font-weight: 700;
    font-size: 18px;
  }

  p {
    color: ${({ theme }) => theme.COLORS.LIGHT_200};
    font-family: "DM Sans", sans-serif;
    font-size: 12px;
    text-align: center;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.MD}) {
    flex-direction: row;
    justify-content: space-between;

    span {
      font-size: 24px;
    }

    p {
      font-size: 14px;
    }
  }
`;
