import styled from "styled-components";

export const DeliveryPanel = styled.section`
  margin-bottom: 20px;
  padding: 20px 24px;
  border: 1px solid ${({ theme }) => theme.COLORS.LIGHT_600};
  border-radius: 16px;
  color: ${({ theme }) => theme.COLORS.LIGHT_300};

  h2 {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-text);
    font-size: 16px;
    font-weight: 600;
  }

  h2 svg {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
  }

  .current {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 4px 16px;
    align-items: start;
  }

  .address {
    overflow-wrap: anywhere;
  }

  .phone {
    grid-column: 1;
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-size: 14px;
  }

  .current .change {
    grid-column: 2;
    grid-row: 1;
  }

  .change {
    padding: 0;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-size: 15px;
    font-weight: 600;
  }

  .hint {
    margin-bottom: 20px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-size: 14px;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-top: 24px;
  }

  .actions > button:first-child {
    max-width: 220px;
  }
`;
