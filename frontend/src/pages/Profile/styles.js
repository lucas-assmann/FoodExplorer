import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  main {
    flex: 1;
    padding-bottom: 48px;
  }
`;

export const Title = styled.h1`
  margin-bottom: 28px;
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(26px, 3vw, 32px);
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 32px;
  max-width: 720px;

  .account {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
    gap: 20px 16px;
    padding-bottom: 32px;
    border-bottom: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
  }

  .account input:disabled {
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
  }

  .actions {
    max-width: 260px;
  }
`;
