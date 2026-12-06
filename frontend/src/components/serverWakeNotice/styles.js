import styled, { keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const Container = styled.div`
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2100;

  display: flex;
  align-items: center;
  gap: 12px;
  width: max-content;
  max-width: calc(100vw - 32px);

  padding: 12px 20px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.COLORS.CAKE_100};
  background-color: ${({ theme }) => theme.COLORS.DARK_900};
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);

  font-family: var(--font-text);
  font-size: 14px;
  line-height: 1.4;

  @media (max-width: 480px) {
    border-radius: 16px;
  }
`;

export const Spinner = styled.span`
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.COLORS.CAKE_100};
  border-top-color: ${({ theme }) => theme.COLORS.CAKE_200};
  animation: ${spin} 0.8s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 2.4s;
  }
`;
