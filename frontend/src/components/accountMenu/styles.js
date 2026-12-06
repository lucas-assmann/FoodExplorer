import styled from "styled-components";

export const Wrapper = styled.div`
  position: relative;
  flex-shrink: 0;
`;

// Círculo com contorno, como o voltar e o coração.
export const Trigger = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;

  background: none;
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
  border-radius: 50%;
  color: ${({ theme }) => theme.COLORS.LIGHT_100};

  svg {
    width: 20px;
    height: 20px;
  }

  &:hover,
  &[aria-expanded="true"] {
    background-color: ${({ theme }) => theme.COLORS.DARK_900};
    border-color: ${({ theme }) => theme.COLORS.LIGHT_500};
    filter: none;
  }
`;

export const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  z-index: 1000;
  min-width: 220px;
  padding: 6px;

  background-color: ${({ theme }) => theme.COLORS.DARK_900};
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
  border-radius: 16px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.5);
  animation: account-menu-in 140ms ease-out;

  .who {
    padding: 10px 12px 12px;
    margin-bottom: 4px;
    border-bottom: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-display);
    font-size: 17px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  button {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 10px 12px;

    background: none;
    border: none;
    border-radius: 10px;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-size: 15px;
    text-align: left;
  }

  button svg {
    width: 18px;
    height: 18px;
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
  }

  button:hover,
  button:focus-visible {
    background-color: ${({ theme }) => theme.COLORS.DARK_1000};
    filter: none;
  }

  .sign-out:hover svg,
  .sign-out:focus-visible svg {
    color: ${({ theme }) => theme.COLORS.FAV_100};
  }

  @keyframes account-menu-in {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
