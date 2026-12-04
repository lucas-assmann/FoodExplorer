import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1500;

  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;

  background-color: rgba(0, 0, 0, 0.7);
`;

export const Dialog = styled.div`
  width: 100%;
  max-width: 420px;
  padding: 32px 24px 24px;

  background-color: ${({ theme }) => theme.COLORS.DARK_700};
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
  border-radius: 16px;

  h2 {
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: "Poppins", sans-serif;
    font-size: 22px;
    font-weight: 500;
  }

  p {
    margin-top: 12px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-family: "Roboto", sans-serif;
    font-size: 16px;
    line-height: 1.5;
  }

  .actions {
    display: flex;
    gap: 16px;
    margin-top: 32px;
  }

  .actions > * {
    flex: 1;
    height: 48px;
  }

  .cancel {
    border: none;
    border-radius: 5px;
    background-color: ${({ theme }) => theme.COLORS.DARK_800};
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: "Poppins", sans-serif;
    font-size: 14px;
    font-weight: 500;
  }
`;
