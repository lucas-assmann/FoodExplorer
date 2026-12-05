import { FaHeart, FaRegHeart } from "react-icons/fa";
import styled from "styled-components";
import { useFavorites } from "../../hooks/favorites";

// Círculo com contorno, ao lado do "Incluir" do card. Favoritado, o
// coração fica cheio e num vermelho mais claro que o dos botões.
const Button = styled.button`
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;

  background: none;
  border: 1px solid ${({ theme, $active }) => $active ? theme.COLORS.FAV_100 : theme.COLORS.DARK_1100};
  border-radius: 50%;
  color: ${({ theme, $active }) => $active ? theme.COLORS.FAV_100 : theme.COLORS.LIGHT_300};

  svg {
    width: 18px;
    height: 18px;
  }

  &:hover {
    border-color: ${({ theme }) => theme.COLORS.FAV_100};
    background-color: ${({ theme }) => theme.COLORS.DARK_900};
  }
`;

export function FavoriteButton({ dish, className }) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(dish.id);

  return (
    <Button
      type="button"
      className={className}
      $active={active}
      onClick={() => toggle(dish)}
      aria-pressed={active}
      aria-label={active ? `Tirar ${dish.name} dos favoritos` : `Favoritar ${dish.name}`}
    >
      {active ? <FaHeart /> : <FaRegHeart />}
    </Button>
  );
}
