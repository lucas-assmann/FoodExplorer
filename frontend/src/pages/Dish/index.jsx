import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiClipboard } from "react-icons/fi";

import { api } from "../../services/api";
import { formatPrice, photoUrl } from "../../utils/format";
import { getErrorMessage } from "../../utils/errors";
import { useAuth } from "../../hooks/auth";
import { useCart } from "../../hooks/cart";
import { useCategories } from "../../hooks/useCategories";
import { USER_ROLE } from "../../utils/roles";

import { Footer } from "../../components/footer";
import { Header } from "../../components/header";
import { Button } from "../../components/button";
import { StatusMessage } from "../../components/statusMessage";
import { PageContainer } from "../../components/pageContainer";
import { BackButton } from "../../components/backButton";
import { DishSlider } from "../../components/swiper";

import {
  Container,
  Content,
  IngredientsSection,
  Details,
  Related
} from "./styles";

export function Dish() {
  const [dish, setDish] = useState(null);
  // Outros pratos da mesma categoria, para o carrossel embaixo.
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const cart = useCart();
  const { categories } = useCategories();

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError(null);
    // Ao trocar de prato pelo carrossel, a página volta ao topo.
    window.scrollTo({ top: 0 });

    api.get(`/dishes/${id}`)
      .then(response => {
        if (!ignore) setDish(response.data);
      })
      .catch(err => {
        if (ignore) return;
        setError(err.response?.status === 404
          ? "Prato não encontrado."
          : getErrorMessage(err, "Não foi possível carregar o prato."));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // Carrossel: busca a lista de pratos e fica com os da mesma categoria.
  // Se falhar, a página só fica sem o carrossel.
  useEffect(() => {
    if (!dish) return undefined;

    let ignore = false;

    api.get("/dishes")
      .then(response => {
        if (ignore) return;
        setRelated(response.data.filter(item =>
          item.category_id === dish.category_id && item.id !== dish.id
        ));
      })
      .catch(() => {
        if (!ignore) setRelated([]);
      });

    return () => {
      ignore = true;
    };
  }, [dish]);

  // Põe 1 unidade e abre a sacola, onde a quantidade se ajusta.
  function handleInclude() {
    cart.add(dish, 1);
    cart.open();
  }

  const category = dish && categories.find(item => item.id === dish.category_id);

  return (
    <Container>
      <Header />
      <PageContainer>
        <BackButton label="Cardápio" current={category?.name} />

        {loading && <StatusMessage role="status">Carregando...</StatusMessage>}

        {!loading && error && <StatusMessage role="alert">{error}</StatusMessage>}

        {!loading && !error && dish && (
          <Content>
            <div className="image">
              <img src={photoUrl(dish.photo)} alt={dish.name} />
            </div>

            <div className="informations">
              <h1>{dish.name}</h1>
              {dish.description && <p>{dish.description}</p>}

              <IngredientsSection>
                {dish.ingredients.map(ingredient => (
                  <span key={ingredient.id}>{ingredient.name}</span>
                ))}
              </IngredientsSection>

              {user.role === USER_ROLE.USER && (
                <Details>
                  <Button
                    className="mobile"
                    icon={FiClipboard}
                    title={`Pedir · ${formatPrice(dish.price)}`}
                    onClick={handleInclude}
                  />
                  <Button
                    className="desktop"
                    title={`Incluir · ${formatPrice(dish.price)}`}
                    onClick={handleInclude}
                  />
                </Details>
              )}

              {user.role === USER_ROLE.ADMIN && (
                <Button
                  onClick={() => navigate(`/dishes/update/${dish.id}`)}
                  title="Editar prato"
                  className="edit"
                />
              )}
            </div>
          </Content>
        )}

        {!loading && !error && dish && related.length > 0 && (
          <Related>
            <DishSlider title={`Mais em ${category?.name ?? "pratos"}`} dishes={related} />
          </Related>
        )}
      </PageContainer>
      <Footer />
    </Container>
  );
}
