import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

// Mesmo layout usado no login (pages/SignIn/styles.js).
export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 64px;
  padding: 48px clamp(24px, 8vw, 64px);

  > h1 {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: clamp(32px, 8vw, 42px);
    white-space: nowrap;

    > svg {
      width: 1.1em;
      height: 1.1em;
      color: ${({ theme }) => theme.COLORS.CAKE_100};
    }
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    flex-direction: row;
    justify-content: space-evenly;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;
  max-width: 476px;

  > p {
    display: none;
  }

  .optional {
    border-top: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
    padding-top: 20px;
  }

  .optional summary {
    cursor: pointer;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-weight: 600;
  }

  .optional summary span {
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-weight: 400;
  }

  .optional[open] summary {
    margin-bottom: 12px;
  }

  .optional .hint {
    margin-bottom: 20px;
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-size: 14px;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.LG}) {
    padding: 64px;
    border-radius: 24px;
    background-color: ${({ theme }) => theme.COLORS.DARK_700};

    > p {
      display: block;
      text-align: center;
      font-family: var(--font-display);
      font-weight: 400;
      font-size: 32px;
      color: ${({ theme }) => theme.COLORS.LIGHT_100};
    }
  }
`;
