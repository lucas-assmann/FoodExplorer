import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 36px 0 16px;

  background: none;
  border: none;
  color: ${({ theme }) => theme.COLORS.LIGHT_300};
  font-family: "Poppins", sans-serif;
  font-size: 24px;
  font-weight: 500;

  svg {
    width: 28px;
    height: 28px;
  }
`;

// "voltar" das páginas internas: volta para a página anterior.
export function BackButton() {
  const navigate = useNavigate();

  return (
    <Button type="button" onClick={() => navigate(-1)}>
      <FiArrowLeft aria-hidden="true" /> voltar
    </Button>
  );
}
