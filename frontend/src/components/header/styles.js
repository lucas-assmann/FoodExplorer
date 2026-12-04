import styled from "styled-components";
import { DEVICE_BREAKPOINTS } from "../../styles/deviceBreakpoints";

export const Logo = styled.button`
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  background: none;
  border: none;
  color: ${({ theme }) => theme.COLORS.LIGHT_100};

  .name {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: "Roboto", sans-serif;
    font-weight: 700;
    font-size: clamp(20px, 2vw, 24px);
    white-space: nowrap;
  }

  .name > svg {
    width: 28px;
    height: 28px;
    color: ${({ theme }) => theme.COLORS.CAKE_100};
  }

  .admin {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-family: "Roboto", sans-serif;
    font-size: 12px;
    line-height: 1;
  }
`;

export const IconButton = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;

  background: none;
  border: none;
  color: ${({ theme }) => theme.COLORS.LIGHT_100};

  svg {
    width: 28px;
    height: 28px;
  }

  .badge {
    position: absolute;
    top: 0;
    right: 0;
    width: 20px;
    height: 20px;
    border-radius: 50%;

    display: flex;
    align-items: center;
    justify-content: center;

    background-color: ${({ theme }) => theme.COLORS.TOMATO_100};
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: "Poppins", sans-serif;
    font-size: 12px;
  }
`;

export const MobileContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  width: 100%;
  padding: 48px clamp(16px, 6vw, 28px) 24px;
  background-color: ${({ theme }) => theme.COLORS.DARK_700};

  .spacer {
    width: 40px;
  }
`;

export const DesktopContainer = styled.header`
  width: 100%;
  background-color: ${({ theme }) => theme.COLORS.DARK_700};

  .inner {
    display: flex;
    align-items: center;
    gap: 24px;

    max-width: 1120px;
    margin-inline: auto;
    padding: 24px clamp(16px, 4vw, 32px);
  }

  .action {
    flex-shrink: 0;
  }

  .action button {
    padding-inline: 24px;
  }

  /* Com os links do cliente, a busca precisa do espaço entre 1024 e 1279px. */
  @media (min-width: ${DEVICE_BREAKPOINTS.XL}) {
    .inner {
      gap: 32px;
    }

    .action {
      width: 216px;
    }
  }
`;

export const Search = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;

  display: flex;
  align-items: center;
  gap: 12px;
  height: 48px;
  padding: 0 14px;

  background-color: ${({ theme }) => theme.COLORS.DARK_900};
  border-radius: 8px;

  &:focus-within {
    outline: 2px solid ${({ theme }) => theme.COLORS.LIGHT_500};
  }

  > svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
  }

  input {
    flex: 1;
    min-width: 0;
    height: 100%;
    background: none;
    border: none;
    outline: none;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: ${({ theme }) => theme.FONTS.ROBOTO.small_regular.fontFamily};
    font-size: 16px;
  }

  input::placeholder {
    color: ${({ theme }) => theme.COLORS.LIGHT_450};
  }
`;

export const Links = styled.nav`
  display: flex;
  align-items: center;
  gap: 16px;

  @media (min-width: ${DEVICE_BREAKPOINTS.XL}) {
    gap: 24px;
  }

  flex-shrink: 0;

  a {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: "Roboto", sans-serif;
    font-size: 16px;
    white-space: nowrap;
  }

  a:hover {
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
  }
`;
