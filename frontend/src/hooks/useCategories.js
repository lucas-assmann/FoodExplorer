import { useEffect, useState } from "react";
import { api } from "../services/api";
import { getErrorMessage } from "../utils/errors";

// As categorias mudam pouco: uma busca só por carregamento da página,
// compartilhada por todos os componentes. Se falhar, tenta de novo depois.
let cached = null;
let pending = null;

function fetchCategories() {
  pending ??= api.get("/categories")
    .then(response => {
      cached = response.data;
      return cached;
    })
    .finally(() => {
      pending = null;
    });

  return pending;
}

// Categorias cadastradas na API (GET /categories), na ordem do id.
export function useCategories() {
  const [categories, setCategories] = useState(() => cached ?? []);
  const [loading, setLoading] = useState(() => !cached);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cached) return undefined;

    let ignore = false;

    fetchCategories()
      .then(data => {
        if (!ignore) setCategories(data);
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
