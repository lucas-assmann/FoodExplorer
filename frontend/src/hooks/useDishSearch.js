import { useEffect, useState } from "react";
import { api } from "../services/api";

const DEBOUNCE_MS = 300;

// Busca de pratos por nome, descrição ou ingrediente (GET /dishes?search=).
// Espera a pessoa parar de digitar e descarta respostas de termos antigos.
export function useDishSearch(term) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const search = term.trim();

  useEffect(() => {
    if (!search) {
      setResults([]);
      setSearched(false);
      setLoading(false);
      return;
    }

    let ignore = false;
    setLoading(true);

    const timer = setTimeout(async () => {
      try {
        // `params` faz o Axios codificar o termo (acentos, &, %...).
        const response = await api.get("/dishes", { params: { search } });
        if (!ignore) setResults(response.data);
      } catch {
        if (!ignore) setResults([]);
      } finally {
        if (!ignore) {
          setLoading(false);
          setSearched(true);
        }
      }
    }, DEBOUNCE_MS);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [search]);

  return { results, loading, searched };
}
