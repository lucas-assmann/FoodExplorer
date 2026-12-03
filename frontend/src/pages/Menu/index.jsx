import { FiX, FiSearch } from "react-icons/fi";
import { Footer } from "../../components/footer";
import { Input } from "../../components/input";
import { Container, Header, Content } from "./styles";
import { ButtonText } from "../../components/buttonText";
import { useAuth } from "../../hooks/auth";
import { useNavigate } from "react-router-dom";
import { USER_ROLE } from "../../utils/roles";
import { useState } from "react";
import { useDishSearch } from "../../hooks/useDishSearch";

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
        <FiX onClick={() => navigate(-1)} style={{ cursor: "pointer" }} aria-label="Fechar menu" />
        <p>Menu</p>
      </Header>

      <Content>
        <div style={{ position: 'relative', width: '100%' }}>
          <Input
            icon={FiSearch}
            placeholder="Busque por pratos ou ingredientes"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {searched && (
            <ul style={{
              position: 'absolute',
              top: '40px',
              backgroundColor: '#fff',
              width: '100%',
              maxHeight: '200px',
              overflowY: 'auto',
              borderRadius: '4px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              zIndex: 1000,
              padding: '10px',
              margin: 0,
              listStyle: 'none',
              color: '#000',
            }}>
              {dishes.length === 0 && (
                <li style={{ padding: '5px 10px', color: '#555' }}>Nenhum prato encontrado.</li>
              )}
              {dishes.map(dish => (
                <li
                  key={dish.id}
                  style={{ padding: '5px 10px', cursor: 'pointer' }}
                  onClick={() => handleSelect(dish.id)}
                >
                  {dish.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="options">
          {user.role === USER_ROLE.ADMIN && (
            <ButtonText title="Novo prato" onClick={() => navigate("/new")} />
          )}
          <ButtonText title="Sair" onClick={handleSignOut} />
        </div>
      </Content>

      <Footer />
    </Container>
  );
}
