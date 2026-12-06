import { Link } from "react-router-dom";

import { useFavorites } from "../../hooks/favorites";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { BackButton } from "../../components/backButton";
import { PageContainer } from "../../components/pageContainer";
import { StatusMessage } from "../../components/statusMessage";
import { DishCard } from "../../components/dishCard";

import { Container, Title, Grid } from "./styles";

export function Favorites() {
  const { dishes, loading } = useFavorites();

  return (
    <Container>
      <Header />
      <PageContainer>
        <BackButton />
        <Title>Meus favoritos</Title>

        {loading && <StatusMessage role="status">Carregando...</StatusMessage>}

        {!loading && dishes.length === 0 && (
          <StatusMessage>
            Você ainda não favoritou nenhum prato. Toque no coração de um prato para guardá-lo aqui.
            <Link to="/">Ver o cardápio</Link>
          </StatusMessage>
        )}

        {!loading && dishes.length > 0 && (
          <Grid>
            {/* O coração do card tira o prato desta lista. */}
            {dishes.map(dish => (
              <li key={dish.id}>
                <DishCard dish={dish} />
              </li>
            ))}
          </Grid>
        )}
      </PageContainer>
      <Footer />
    </Container>
  );
}
