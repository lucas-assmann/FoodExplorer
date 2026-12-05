import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiClipboard, FiPlus, FiMinus } from "react-icons/fi";

import { api } from "../../services/api";
import { formatPrice, photoUrl } from "../../utils/format";
import { getErrorMessage } from "../../utils/errors";
import { useAuth } from "../../hooks/auth";
import { useCart } from "../../hooks/cart";
import { useCategories } from "../../hooks/useCategories";
import { useToast } from "../../hooks/toast";
import { MAX_QUANTITY } from "../../providers/CartProvider";
import { USER_ROLE } from "../../utils/roles";

import { Footer } from "../../components/footer";
import { Header } from "../../components/header";
import { Button } from "../../components/button";
import { StatusMessage } from "../../components/statusMessage";
import { PageContainer } from "../../components/pageContainer";
import { BackButton } from "../../components/backButton";

import {
  Container,
  Content,
  IngredientsSection,
  Details,
  QuantityControl
} from "./styles";

export function Dish() {
  const [quantity, setQuantity] = useState(1);
  const [dish, setDish] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const cart = useCart();
  const toast = useToast();
  const { categories } = useCategories();

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError(null);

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

  const handleIncrease = () => setQuantity(prev => Math.min(MAX_QUANTITY, prev + 1));

  function handleInclude() {
    cart.add(dish, quantity);
    toast.success(`${quantity}× ${dish.name} no pedido.`);
    setQuantity(1);
  }
  const handleDecrease = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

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
                  <QuantityControl>
                    <button type="button" onClick={handleDecrease} aria-label="Diminuir quantidade">
                      <FiMinus />
                    </button>
                    <span>{quantity}</span>
                    <button type="button" onClick={handleIncrease} aria-label="Aumentar quantidade">
                      <FiPlus />
                    </button>
                  </QuantityControl>

                  <Button
                    className="mobile"
                    icon={FiClipboard}
                    title={`Pedir · ${formatPrice(dish.price * quantity)}`}
                    onClick={handleInclude}
                  />
                  <Button
                    className="desktop"
                    title={`Incluir · ${formatPrice(dish.price * quantity)}`}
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
      </PageContainer>
      <Footer />
    </Container>
  );
}
