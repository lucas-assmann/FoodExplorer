import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

import { useDishSearch } from "../../hooks/useDishSearch";
import { SearchResults } from "../searchResults";
import { Form } from "./styles";

// Busca do cabeçalho (desktop) e do menu (celular).
// Enquanto digita, mostra uma prévia agrupada por categoria; o Enter (ou
// "Ver todos os resultados") abre a página /search, que tem os filtros.
export function SearchBox({ initialTerm = "", className }) {
  const navigate = useNavigate();
  const formRef = useRef(null);

  const [term, setTerm] = useState(initialTerm);
  const [open, setOpen] = useState(false);
  // Só busca com a prévia aberta (ex.: não busca ao abrir a página /search).
  const { results, searched } = useDishSearch(open ? term : "");

  function goToResults(event) {
    event?.preventDefault();
    const q = term.trim();
    setOpen(false);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  function handleSelect(dishId) {
    setOpen(false);
    setTerm("");
    navigate(`/dishes/${dishId}`);
  }

  // Fecha a prévia quando o foco sai da busca (mas não ao clicar nela).
  function handleBlur(event) {
    if (!formRef.current?.contains(event.relatedTarget)) {
      setOpen(false);
    }
  }

  return (
    <Form
      ref={formRef}
      role="search"
      className={className}
      onSubmit={goToResults}
      onBlur={handleBlur}
      onKeyDown={event => event.key === "Escape" && setOpen(false)}
    >
      <FiSearch aria-hidden="true" />
      <input
        type="search"
        enterKeyHint="search"
        placeholder="Busque por pratos ou ingredientes"
        aria-label="Buscar pratos ou ingredientes"
        value={term}
        onChange={event => {
          setTerm(event.target.value);
          setOpen(true);
        }}
        onFocus={() => term.trim() && setOpen(true)}
      />
      {open && searched && (
        <SearchResults dishes={results} onSelect={handleSelect} onSeeAll={goToResults} />
      )}
    </Form>
  );
}
