import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { api } from "../../services/api";
import { getErrorMessage } from "../../utils/errors";
import { useCategories } from "../../hooks/useCategories";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { BackButton } from "../../components/backButton";
import { PageContainer } from "../../components/pageContainer";
import { StatusMessage } from "../../components/statusMessage";
import { DishCard } from "../../components/dishCard";

import { Container, Title, Summary, Filters, Grid } from "./styles";

// Resultados da busca: /search?q=termo&categoria=id.
// O filtro fica na URL, então dá para voltar, recarregar ou compartilhar.
export function Search() {
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const selected = params.get("categoria");

  const { categories } = useCategories();
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    api.get("/dishes", { params: q ? { search: q } : {} })
      .then(response => {
        if (!ignore) setDishes(response.data);
      })
      .catch(err => {
        if (!ignore) setError(getErrorMessage(err, "Não foi possível buscar os pratos."));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [q]);

  // Só aparecem as categorias que têm resultado.
  const filters = categories
    .map(category => ({
      id: String(category.id),
      name: category.name,
      count: dishes.filter(dish => dish.category_id === category.id).length,
    }))
    .filter(filter => filter.count > 0);

  const visible = selected
    ? dishes.filter(dish => String(dish.category_id) === selected)
    : dishes;

  function selectCategory(id) {
    const next = new URLSearchParams(params);
    if (id) next.set("categoria", id);
    else next.delete("categoria");
    setParams(next, { replace: true });
  }

  const title = q ? `Resultados para “${q}”` : "Todo o cardápio";

  return (
    <Container>
      <Header />
      <PageContainer>
        <BackButton />
        <Title>{title}</Title>

        {loading && <StatusMessage role="status">Buscando...</StatusMessage>}

        {!loading && error && <StatusMessage role="alert">{error}</StatusMessage>}

        {!loading && !error && dishes.length === 0 && (
          <StatusMessage>
            Nenhum prato encontrado para “{q}”. Tente outro nome ou um ingrediente.
            <Link to="/">Ver o cardápio</Link>
          </StatusMessage>
        )}

        {!loading && !error && dishes.length > 0 && (
          <>
            <Filters role="group" aria-label="Filtrar por categoria">
              <button type="button" aria-pressed={!selected} onClick={() => selectCategory(null)}>
                Todos <span>{dishes.length}</span>
              </button>
              {filters.map(filter => (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={selected === filter.id}
                  onClick={() => selectCategory(filter.id)}
                >
                  {filter.name} <span>{filter.count}</span>
                </button>
              ))}
            </Filters>

            <Summary role="status">
              {visible.length} {visible.length === 1 ? "prato" : "pratos"}
            </Summary>

            {visible.length === 0 ? (
              <StatusMessage>
                Nenhum resultado nesta categoria.
                <button type="button" onClick={() => selectCategory(null)}>Ver todos</button>
              </StatusMessage>
            ) : (
              <Grid>
                {visible.map(dish => (
                  <li key={dish.id}>
                    <DishCard dish={dish} />
                  </li>
                ))}
              </Grid>
            )}
          </>
        )}
      </PageContainer>
      <Footer />
    </Container>
  );
}
