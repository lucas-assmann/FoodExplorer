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
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    cursor: pointer;
  }

  .quantity {
    min-width: 24px;
    text-align: center;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: ${({ theme }) => theme.FONTS.ROBOTO.big_bold.fontFamily};
    font-size: 20px;
  }
`;
