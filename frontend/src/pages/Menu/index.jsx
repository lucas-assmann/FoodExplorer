import { FiX, FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { Footer } from "../../components/footer";
import { Input } from "../../components/input";
import { ButtonText } from "../../components/buttonText";
import { SearchResults } from "../../components/searchResults";
import { useAuth } from "../../hooks/auth";
import { useDishSearch } from "../../hooks/useDishSearch";
import { USER_ROLE } from "../../utils/roles";
import { Container, Header, Content } from "./styles";

export function Menu() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const { results: dishes, searched } = useDishSearch(search);

  function handleSignOut() {
    navigate("/");
    signOut();
  }

  function handleSelect(dishId) {
    setSearch("");
    navigate(`/dishes/${dishId}`);
  }

  return (
    <Container>
      <Header>
        <button type="button" onClick={() => navigate(-1)} aria-label="Fechar menu">
          <FiX />
        </button>
        <p>Menu</p>
      </Header>

      <Content>
        <div className="search">
          <Input
            icon={FiSearch}
            type="search"
            placeholder="Busque por pratos ou ingredientes"
            aria-label="Buscar pratos ou ingredientes"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {searched && <SearchResults dishes={dishes} onSelect={handleSelect} />}
        </div>

        <nav className="options">
          {user.role === USER_ROLE.ADMIN && (
            <>
              <ButtonText title="Novo prato" onClick={() => navigate("/new")} />
              <ButtonText title="Pedidos" onClick={() => navigate("/orders")} />
            </>
          )}
          {user.role === USER_ROLE.USER && (
            <>
              <ButtonText title="Meus favoritos" onClick={() => navigate("/favorites")} />
              <ButtonText title="Histórico de pedidos" onClick={() => navigate("/orders")} />
            </>
          )}
          <ButtonText title="Sair" onClick={handleSignOut} />
        </nav>
      </Content>

      <Footer />
    </Container>
  );
}
