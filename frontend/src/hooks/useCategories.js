import { useEffect, useState } from "react";
import { api } from "../services/api";
import { getErrorMessage } from "../utils/errors";

// Categorias cadastradas na API (GET /categories), na ordem do id.
export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    api.get("/categories")
      .then(response => {
        if (!ignore) setCategories(response.data);
      })
      .catch(err => {
        if (!ignore) setError(getErrorMessage(err, "Não foi possível carregar as categorias."));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  return { categories, loading, error };
}
