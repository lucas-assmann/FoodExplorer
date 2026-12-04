import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;

  label {
    display: flex;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-family: ${({ theme }) => theme.FONTS.ROBOTO.small_regular.fontFamily};
    font-size: 16px;
    margin-bottom: 8px;
  }

  textarea {
    width: 100%;
    height: 172px;
    padding: 14px;
    resize: vertical;

    background-color: ${({ theme }) => theme.COLORS.DARK_900};
    border: none;
    border-radius: 8px;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: ${({ theme }) => theme.FONTS.ROBOTO.small_regular.fontFamily};
    font-size: 16px;
    line-height: 1.5;
  }

  textarea::placeholder {
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
  }

  textarea:focus {
    outline: 2px solid ${({ theme }) => theme.COLORS.LIGHT_500};
  }
`;
