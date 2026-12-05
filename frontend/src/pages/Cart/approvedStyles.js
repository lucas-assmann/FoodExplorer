import styled, { keyframes } from "styled-components";

// O selo desenha o anel e depois o "check", uma vez só.
const draw = keyframes`
  to { stroke-dashoffset: 0; }
`;

const pop = keyframes`
  0% { transform: scale(0.8); opacity: 0; }
  60% { transform: scale(1.04); opacity: 1; }
  100% { transform: scale(1); }
`;

export const Receipt = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(100%, 520px);
  margin: 8px auto 48px;
  padding: clamp(24px, 5vw, 40px);

  background-color: ${({ theme }) => theme.COLORS.DARK_700};
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
  border-radius: 24px;
  text-align: center;

  .seal {
    width: 72px;
    height: 72px;
    margin-bottom: 16px;
    fill: none;
    stroke: ${({ theme }) => theme.COLORS.MINT_100};
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
    animation: ${pop} 0.45s ease-out both;
  }

  .ring {
    stroke-dasharray: 183;
    stroke-dashoffset: 183;
    animation: ${draw} 0.5s ease-out 0.1s forwards;
  }

  .check {
    stroke-width: 4;
    stroke-dasharray: 40;
    stroke-dashoffset: 40;
    animation: ${draw} 0.3s ease-out 0.55s forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .seal,
    .ring,
    .check {
      animation: none;
      stroke-dashoffset: 0;
    }
  }

  h1 {
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: var(--font-display);
    font-weight: 400;
    font-size: clamp(28px, 4vw, 36px);
    letter-spacing: -0.01em;
    line-height: 1.15;
  }

  .lead {
    margin-top: 6px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
  }

  .meta {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    width: 100%;
    margin-top: 28px;
    padding-bottom: 16px;
    border-bottom: 1px dashed ${({ theme }) => theme.COLORS.DARK_1100};
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-size: 14px;

    strong {
      color: ${({ theme }) => theme.COLORS.LIGHT_100};
      font-weight: 600;
    }
  }

  /* Andamento: o status atual cheio e os anteriores com contorno. */
  .steps {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    width: 100%;
    margin-top: 20px;
    list-style: none;

    li {
      padding: 8px 4px;
      border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
      border-radius: 999px;
      color: ${({ theme }) => theme.COLORS.LIGHT_500};
      font-size: 13px;
      font-weight: 500;
    }

    li.done {
      border-color: ${({ theme }) => theme.COLORS.MINT_100};
      color: ${({ theme }) => theme.COLORS.MINT_100};
    }

    li[aria-current="step"] {
      background-color: ${({ theme }) => theme.COLORS.MINT_100};
      color: ${({ theme }) => theme.COLORS.DARK_100};
      font-weight: 600;
    }
  }

  .items {
    width: 100%;
    margin-top: 20px;
    list-style: none;

    li {
      display: grid;
      grid-template-columns: 40px 1fr auto;
      align-items: center;
      gap: 12px;
      padding: 8px 0;
      text-align: left;
    }

    img,
    .no-photo {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
      background-color: ${({ theme }) => theme.COLORS.DARK_900};
    }

    .name {
      color: ${({ theme }) => theme.COLORS.LIGHT_300};
      overflow-wrap: anywhere;
    }

    .price {
      color: ${({ theme }) => theme.COLORS.LIGHT_400};
      white-space: nowrap;
    }
  }

  .total {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    width: 100%;
    margin-top: 12px;
    padding-top: 16px;
    border-top: 1px dashed ${({ theme }) => theme.COLORS.DARK_1100};
    color: ${({ theme }) => theme.COLORS.LIGHT_400};

    strong {
      color: ${({ theme }) => theme.COLORS.CAKE_200};
      font-size: 24px;
      font-weight: 600;
    }
  }

  .delivery {
    width: 100%;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px dashed ${({ theme }) => theme.COLORS.DARK_1100};
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    text-align: left;
    overflow-wrap: anywhere;

    span {
      display: block;
      margin-bottom: 4px;
      color: ${({ theme }) => theme.COLORS.LIGHT_400};
      font-size: 14px;
    }

    .phone {
      margin-top: 2px;
      color: ${({ theme }) => theme.COLORS.LIGHT_500};
      font-size: 14px;
    }
  }

  .actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    margin-top: 28px;
  }

  .secondary {
    display: grid;
    place-items: center;
    height: 48px;
    border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
    border-radius: 999px;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-size: 15px;
    font-weight: 600;

    &:hover {
      border-color: ${({ theme }) => theme.COLORS.LIGHT_500};
      background-color: ${({ theme }) => theme.COLORS.DARK_900};
    }
  }
`;
