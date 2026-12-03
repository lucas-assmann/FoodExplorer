import styled from 'styled-components';

export const SelectContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const Label = styled.label`
  display: flex;
  color: ${({ theme }) => theme.COLORS.LIGHT_400};
  font-family: ${({ theme }) => theme.FONTS.ROBOTO.small_regular.fontFamily};
  font-size: 16px;
  margin-bottom: 8px;
`;

export const Select = styled.select`
  width: 100%;
  height: 48px;
  padding: 0 14px;

  background-color: ${({ theme }) => theme.COLORS.DARK_900};
  color: ${({ theme }) => theme.COLORS.LIGHT_400};
  font-family: ${({ theme }) => theme.FONTS.ROBOTO.small_regular.fontFamily};
  font-size: 16px;

  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:focus {
    outline: 2px solid ${({ theme }) => theme.COLORS.LIGHT_500};
  }
`;

export const Option = styled.option`
  padding: 8px;
`;
