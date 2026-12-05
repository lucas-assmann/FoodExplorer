import styled from "styled-components";

export const PaymentPanel = styled.div`
  border: 1px solid ${({ theme }) => theme.COLORS.LIGHT_600};
  border-radius: 8px;
  overflow: hidden;

  .content {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 24px;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: "Roboto", sans-serif;
  }

  .simulation {
    padding: 12px 16px;
    font-size: 14px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    background-color: ${({ theme }) => theme.COLORS.DARK_800};
    border-left: 4px solid ${({ theme }) => theme.COLORS.CAKE_200};
    border-radius: 4px;
  }

  .processing {
    padding: 48px 0;
    text-align: center;
    font-size: 18px;
  }

  .pix {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    text-align: center;
  }

  .credit {
    display: flex;
    flex-direction: column;
    gap: 16px;

    .row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 16px;
    }
  }

  .test-card {
    align-self: flex-start;
    padding: 0;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-size: 14px;
    text-decoration: underline;
  }

  .error {
    color: ${({ theme }) => theme.COLORS.TOMATO_400};
  }
`;

export const Tabs = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 72px;

    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    background: none;
    border: none;
    border-bottom: 1px solid ${({ theme }) => theme.COLORS.LIGHT_600};
    font-family: "Roboto", sans-serif;
    font-size: 16px;
  }

  button + button {
    border-left: 1px solid ${({ theme }) => theme.COLORS.LIGHT_600};
  }

  button[aria-selected="true"] {
    background-color: ${({ theme }) => theme.COLORS.DARK_800};
  }
`;

export const PixCode = styled.svg`
  width: 200px;
  max-width: 100%;
  aspect-ratio: 1;
  border-radius: 4px;
`;
