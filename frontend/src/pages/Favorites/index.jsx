import { Link } from "react-router-dom";

import { useFavorites } from "../../hooks/favorites";
import { photoUrl } from "../../utils/format";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { BackButton } from "../../components/backButton";
import { PageContainer } from "../../components/pageContainer";
import { StatusMessage } from "../../components/statusMessage";

import { Container, Title, Grid, Card } from "./styles";

export function Favorites() {
  const { dishes, loading, toggle } = useFavorites();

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
            {dishes.map(dish => (
              <Card key={dish.id}>
                <img src={photoUrl(dish.photo)} alt="" />
                <div>
                  <Link to={`/dishes/${dish.id}`}>{dish.name}</Link>
                  <button type="button" onClick={() => toggle(dish)}>
                    Remover dos favoritos
                  </button>
                </div>
              </Card>
            ))}
          </Grid>
        )}
      </PageContainer>
      <Footer />
    </Container>
  );
}
