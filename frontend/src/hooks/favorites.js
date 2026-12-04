import { createContext, useContext } from "react";

// Valor usado fora do FavoritesProvider (o admin não tem favoritos).
const NO_FAVORITES = {
  dishes: [],
  loading: false,
  isFavorite: () => false,
  toggle: () => {},
};

// O FavoritesProvider (em src/providers) preenche este contexto.
const FavoritesContext = createContext(NO_FAVORITES);

function useFavorites() {
  return useContext(FavoritesContext);
}

export { FavoritesContext, useFavorites };
