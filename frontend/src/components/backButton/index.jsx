import { FiChevronLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 32px 0 16px;

  background: none;
  border: none;
  color: ${({ theme }) => theme.COLORS.LIGHT_400};
  font-family: var(--font-text);
  font-size: 15px;

  .circle {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    flex-shrink: 0;

    border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
    border-radius: 50%;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
  }

  .circle svg {
    width: 20px;
    height: 20px;
  }

  strong {
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-weight: 500;
  }

  .circle {
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  &:hover .circle {
    border-color: ${({ theme }) => theme.COLORS.LIGHT_500};
    background-color: ${({ theme }) => theme.COLORS.DARK_900};
  }
`;

// Voltar das páginas internas: volta para a página anterior.
// Com `current`, mostra o caminho "label / current" (ex.: "Cardápio / Refeições").
export function BackButton({ label = "Voltar", current }) {
  const navigate = useNavigate();

  return (
    <Button type="button" onClick={() => navigate(-1)} aria-label={current ? `Voltar (${label} / ${current})` : undefined}>
      <span className="circle" aria-hidden="true"><FiChevronLeft /></span>
      <span>
        {current ? <>{label} / <strong>{current}</strong></> : label}
      </span>
    </Button>
  );
}
