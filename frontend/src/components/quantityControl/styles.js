import styled from "styled-components";

export const Container = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    background: none;
    border: none;
    border-radius: 50%;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    cursor: pointer;

    &:hover {
      background-color: ${({ theme }) => theme.COLORS.DARK_900};
    }
  }

  .quantity {
    min-width: 24px;
    text-align: center;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: var(--font-text);
    font-size: 20px;
    font-weight: 600;
  }
`;
