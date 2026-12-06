import { FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { Footer } from "../../components/footer";
import { ButtonText } from "../../components/buttonText";
import { SearchBox } from "../../components/searchBox";
import { useAuth } from "../../hooks/auth";
import { USER_ROLE } from "../../utils/roles";
import { Container, Header, Content } from "./styles";

export function Menu() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    navigate("/");
    signOut();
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
        <SearchBox className="search" />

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
              <ButtonText title="Meu perfil" onClick={() => navigate("/profile")} />
            </>
          )}
          <ButtonText title="Sair" onClick={handleSignOut} />
        </nav>
      </Content>

      <Footer />
    </Container>
  );
}
