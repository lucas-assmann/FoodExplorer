import { useCallback, useEffect, useState } from "react";

import { Container, Banner, Content, DishSliderWrapper, RetryButton } from "./styles";
import { PageContainer } from "../../components/pageContainer";
import { StatusMessage as Status } from "../../components/statusMessage";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { Button } from "../../components/button";
import Banner_img from "../../assets/banner.webp";
import { DishSlider } from "../../components/swiper";
import { api } from "../../services/api";
import { getErrorMessage } from "../../utils/errors";

export function Home() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Uma seção por categoria da API que tenha pratos, na ordem do id.
  const loadHome = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [categories, dishes] = await Promise.all([
        api.get("/categories"),
        api.get("/dishes"),
      ]);

      const withDishes = categories.data
        .map(category => ({
          ...category,
          dishes: dishes.data.filter(dish => dish.category_id === category.id),
        }))
        .filter(category => category.dishes.length > 0);

      setSections(withDishes);
    } catch (err) {
      setError(getErrorMessage(err, "Não foi possível carregar os pratos."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHome();
  }, [loadHome]);

  return (
    <Container>
      <Header />

      <PageContainer>
        <Banner>
          <img src={Banner_img} alt="" width="720" height="915" />
          <Content>
            <h1>Sabores inigualáveis</h1>
            <p>Sinta o cuidado do preparo com ingredientes selecionados.</p>
          </Content>
        </Banner>

        {loading && <Status role="status">Carregando pratos...</Status>}

        {!loading && error && (
          <Status role="alert">
            <span>{error}</span>
            <RetryButton>
              <Button title="Tentar de novo" onClick={loadHome} />
            </RetryButton>
          </Status>
        )}

        {!loading && !error && sections.length === 0 && (
          <Status>Nenhum prato cadastrado ainda.</Status>
        )}

        {!loading && !error && sections.map(section => (
          <DishSliderWrapper key={section.id}>
            <h2>{section.name}</h2>
            <DishSlider dishes={section.dishes} />
          </DishSliderWrapper>
        ))}
      </PageContainer>

      <Footer />
    </Container>
  );
}
