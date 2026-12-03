import styled from "styled-components";

export const List = styled.div`
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 2000;

  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: min(380px, calc(100vw - 48px));
`;

export const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 14px 16px;
  border-radius: 8px;
  border-left: 4px solid
    ${({ theme, $type }) => ($type === "error" ? theme.COLORS.TOMATO_300 : theme.COLORS.MINT_100)};
  background-color: ${({ theme }) => theme.COLORS.DARK_900};
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);

  font-family: "Roboto", sans-serif;
  font-size: 14px;
  line-height: 1.5;

  > svg {
    flex-shrink: 0;
    color: ${({ theme, $type }) => ($type === "error" ? theme.COLORS.TOMATO_400 : theme.COLORS.MINT_100)};
  }

  > span {
    flex: 1;
  }

  > button {
    display: flex;
    border: none;
    background: none;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    cursor: pointer;
  }
`;
