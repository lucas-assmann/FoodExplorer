import styled from "styled-components";

import { useCategories } from "../../hooks/useCategories";
import { formatPrice, photoUrl } from "../../utils/format";

// Na prévia, no máximo esta quantidade de pratos por categoria;
// o resto fica na página de resultados.
const PER_GROUP = 3;

const Panel = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  z-index: 1000;

  max-height: min(420px, 70vh);
  overflow-y: auto;
  padding: 8px;

  background-color: ${({ theme }) => theme.COLORS.DARK_900};
  border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
  border-radius: 16px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.5);
  text-align: left;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => theme.COLORS.DARK_1100} transparent;

  ul {
    list-style: none;
  }

  .group + .group {
    margin-top: 4px;
    padding-top: 4px;
    border-top: 1px solid ${({ theme }) => theme.COLORS.DARK_1000};
  }

  .group-title {
    padding: 8px 10px 4px;
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-size: 13px;
    font-weight: 600;
  }

  .dish {
    width: 100%;
    display: grid;
    grid-template-columns: 36px 1fr auto;
    align-items: center;
    gap: 12px;
    padding: 6px 10px;

    background: none;
    border: none;
    border-radius: 10px;
    color: ${({ theme }) => theme.COLORS.LIGHT_300};
    font-size: 15px;
    text-align: left;
  }

  .dish:hover,
  .dish:focus-visible {
    background-color: ${({ theme }) => theme.COLORS.DARK_1000};
    filter: none;
  }

  .dish img {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    object-fit: cover;
  }

  .dish .name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .dish .price {
    color: ${({ theme }) => theme.COLORS.CAKE_200};
    font-size: 14px;
  }

  .more {
    padding: 2px 10px 6px 58px;
    color: ${({ theme }) => theme.COLORS.LIGHT_500};
    font-size: 13px;
  }

  /* Fica sempre à vista no pé da prévia, mesmo com a lista rolando. */
  .see-all {
    position: sticky;
    bottom: 0;
    width: 100%;
    margin-top: 6px;
    padding: 10px;

    background-color: ${({ theme }) => theme.COLORS.DARK_900};
    box-shadow: 0 -10px 12px ${({ theme }) => theme.COLORS.DARK_900};
    border: 1px solid ${({ theme }) => theme.COLORS.DARK_1100};
    border-radius: 999px;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-size: 14px;
    font-weight: 600;
  }

  .see-all:hover {
    background-color: ${({ theme }) => theme.COLORS.DARK_1000};
    border-color: ${({ theme }) => theme.COLORS.LIGHT_500};
    filter: none;
  }

  .empty {
    padding: 10px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
  }
`;

// Agrupa os pratos pela categoria, na ordem das categorias da API.
function groupByCategory(dishes, categories) {
  const groups = categories
    .map(category => ({
      id: category.id,
      name: category.name,
      dishes: dishes.filter(dish => dish.category_id === category.id),
    }))
    .filter(group => group.dishes.length > 0);

  // Pratos de uma categoria que não veio da API (ou antes de as categorias chegarem).
  const known = new Set(categories.map(category => category.id));
  const others = dishes.filter(dish => !known.has(dish.category_id));
  if (others.length > 0) groups.push({ id: "outros", name: "Pratos", dishes: others });

  return groups;
}

// Prévia dos resultados, usada pela SearchBox.
export function SearchResults({ dishes, onSelect, onSeeAll }) {
  const { categories } = useCategories();

  if (dishes.length === 0) {
    return (
      <Panel>
        <p className="empty" role="status">Nenhum prato encontrado.</p>
      </Panel>
    );
  }

  const groups = groupByCategory(dishes, categories);

  return (
    <Panel aria-label="Resultados da busca">
      {groups.map(group => (
        <section key={group.id} className="group" aria-label={group.name}>
          <p className="group-title">{group.name}</p>
          <ul>
            {group.dishes.slice(0, PER_GROUP).map(dish => (
              <li key={dish.id}>
                <button type="button" className="dish" onClick={() => onSelect(dish.id)}>
                  <img src={photoUrl(dish.photo)} alt="" />
                  <span className="name">{dish.name}</span>
                  <span className="price">{formatPrice(dish.price)}</span>
                </button>
              </li>
            ))}
          </ul>
          {group.dishes.length > PER_GROUP && (
            <p className="more">+ {group.dishes.length - PER_GROUP} em {group.name.toLowerCase()}</p>
          )}
        </section>
      ))}

      <button type="button" className="see-all" onClick={onSeeAll}>
        Ver todos os resultados ({dishes.length})
      </button>
    </Panel>
  );
}
