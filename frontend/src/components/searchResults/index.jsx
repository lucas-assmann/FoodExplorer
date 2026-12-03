import styled from "styled-components";
import { formatPrice } from "../../utils/format";

const List = styled.ul`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 1000;

  max-height: 280px;
  overflow-y: auto;
  padding: 6px;
  list-style: none;

  background-color: ${({ theme }) => theme.COLORS.DARK_900};
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
  border-radius: 8px;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.45);

  li {
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-family: ${({ theme }) => theme.FONTS.ROBOTO.small_regular.fontFamily};
    font-size: 15px;
  }

  button {
    width: 100%;
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 12px;

    background: none;
    border: none;
    border-radius: 6px;
    color: inherit;
    font: inherit;
    text-align: left;
  }

  button:hover,
  button:focus-visible {
    background-color: ${({ theme }) => theme.COLORS.DARK_1000};
  }

  .price {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    flex-shrink: 0;
  }

  .empty {
    padding: 10px 12px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
  }
`;

// Lista de resultados da busca, usada no cabeçalho do desktop e no menu do celular.
export function SearchResults({ dishes, onSelect }) {
  return (
    <List aria-label="Resultados da busca">
      {dishes.length === 0 && <li className="empty">Nenhum prato encontrado.</li>}
      {dishes.map(dish => (
        <li key={dish.id}>
          <button type="button" onClick={() => onSelect(dish.id)}>
            <span>{dish.name}</span>
            <span className="price">{formatPrice(dish.price)}</span>
          </button>
        </li>
      ))}
    </List>
  );
}
