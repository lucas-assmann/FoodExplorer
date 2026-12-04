import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import { FavoritesContext } from "../hooks/favorites";
import { useToast } from "../hooks/toast";
import { getErrorMessage } from "../utils/errors";

// Favoritos do cliente, carregados uma vez e compartilhados por todos os cards.
// A troca aparece na hora e é desfeita se a API recusar.
function FavoritesProvider({ children }) {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    let ignore = false;

    api.get("/favorites")
      .then(response => {
        if (!ignore) setDishes(response.data);
      })
      .catch(err => {
        if (!ignore) toast.error(getErrorMessage(err, "Não foi possível carregar os favoritos."));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [toast]);

  const isFavorite = useCallback(
    dishId => dishes.some(dish => dish.id === dishId),
    [dishes]
  );

  const toggle = useCallback(async dish => {
    const wasFavorite = dishes.some(item => item.id === dish.id);
    const previous = dishes;

    setDishes(wasFavorite
      ? dishes.filter(item => item.id !== dish.id)
      : [dish, ...dishes]);

    try {
      if (wasFavorite) {
        await api.delete(`/favorites/${dish.id}`);
      } else {
        await api.put(`/favorites/${dish.id}`);
      }
    } catch (err) {
      setDishes(previous);
      toast.error(getErrorMessage(err, "Não foi possível atualizar os favoritos."));
    }
  }, [dishes, toast]);

  const value = useMemo(
    () => ({ dishes, loading, isFavorite, toggle }),
    [dishes, loading, isFavorite, toggle]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export { FavoritesProvider };
