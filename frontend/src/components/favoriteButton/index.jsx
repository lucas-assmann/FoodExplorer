import { FaHeart, FaRegHeart } from "react-icons/fa";
import styled from "styled-components";
import { useFavorites } from "../../hooks/favorites";

const Button = styled.button`
  display: flex;
  padding: 4px;
  background: none;
  border: none;
  color: ${({ theme, $active }) => $active ? theme.COLORS.TOMATO_300 : theme.COLORS.LIGHT_300};

  svg {
    width: 24px;
    height: 24px;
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
