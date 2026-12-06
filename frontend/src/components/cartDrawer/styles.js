import styled, { keyframes } from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

const slideIn = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 40;
  background-color: rgba(0, 4, 5, 0.7);
  animation: ${fadeIn} 0.2s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

// Ocupa a tela toda no celular; no desktop, uma coluna à direita.
export const Panel = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 50;

  display: flex;
  flex-direction: column;
  width: 100%;

  background-color: ${({ theme }) => theme.COLORS.DARK_700};
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  animation: ${slideIn} 0.25s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  @media (min-width: ${DEVICE_BREAKPOINTS.MD}) {
    width: 420px;
    border-left: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
  }

  > header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px;
    border-bottom: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
  }

  h2 {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: 26px;
    letter-spacing: -0.01em;
  }

  .close {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    background: none;
    border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
    border-radius: 50%;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};

    svg {
      width: 20px;
      height: 20px;
    }

    &:hover {
      border-color: ${({ theme }) => theme.COLORS.LIGHT_500};
      background-color: ${({ theme }) => theme.COLORS.DARK_900};
    }
  }

  .notice {
    margin: 16px 24px 0;
    padding: 12px 16px;
    background-color: ${({ theme }) => theme.COLORS.DARK_800};
    border-left: 4px solid ${({ theme }) => theme.COLORS.CARROT_100};
    border-radius: 8px;
    font-size: 14px;
  }

  .items {
    flex: 1;
    overflow-y: auto;
    list-style: none;
    padding: 8px 24px;
  }

  .items li {
    display: grid;
    grid-template-columns: 64px 1fr auto;
    align-items: start;
    gap: 14px;
    padding: 16px 0;
    border-bottom: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
  }

  .items img {
    width: 64px;
    aspect-ratio: 1;
    border-radius: 50%;
    object-fit: cover;
  }

  .info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    min-width: 0;
  }

  .info strong {
    font-family: var(--font-display);
    font-weight: 400;
    font-size: 18px;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    overflow-wrap: anywhere;
  }

  .info .price {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-weight: 600;
  }

  .info > div {
    margin-top: 6px;
    margin-left: -6px;
  }

  .remove {
    display: flex;
    padding: 6px;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.TOMATO_400};

    svg {
      width: 20px;
      height: 20px;
    }
  }

  > footer {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 20px 24px 24px;
    border-top: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
  }

  .total {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};

    strong {
      color: ${({ theme }) => theme.COLORS.CAKE_200};
      font-family: var(--font-text);
      font-weight: 600;
      font-size: 24px;
    }
  }

  .link {
    align-self: center;
    padding: 6px;
    background: none;
    border: none;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-size: 15px;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .empty {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 24px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
  }
`;
