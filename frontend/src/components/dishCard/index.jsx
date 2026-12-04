import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiPenTool } from "react-icons/fi";

import { QuantityControl } from "../quantityControl";
import { FavoriteButton } from "../favoriteButton";
import { useAuth } from "../../hooks/auth";
import { useCart } from "../../hooks/cart";
import { useToast } from "../../hooks/toast";
import { USER_ROLE } from "../../utils/roles";
import { formatPrice, photoUrl } from "../../utils/format";
import { MAX_QUANTITY } from "../../providers/CartProvider";
import { Container } from "./styles";

// Card de um prato no carrossel. Cada card tem a sua própria quantidade.
export function DishCard({ dish }) {
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const { user } = useAuth();
  const cart = useCart();
  const toast = useToast();

  const isAdmin = user.role === USER_ROLE.ADMIN;

  function handleInclude() {
    cart.add(dish, quantity);
    toast.success(`${quantity}× ${dish.name} no pedido.`);
    setQuantity(1);
  }

  return (
    <Container>
      {!isAdmin && <FavoriteButton dish={dish} className="favorite" />}

      {isAdmin && (
        <button
          type="button"
          className="edit"
          onClick={() => navigate(`/dishes/update/${dish.id}`)}
          aria-label={`Editar ${dish.name}`}
        >
          <FiPenTool />
        </button>
      )}

      <Link to={`/dishes/${dish.id}`} className="open">
        <img src={photoUrl(dish.photo)} alt={dish.name} loading="lazy" />
        <h3>{dish.name}</h3>
      </Link>

      {dish.description && <p className="description">{dish.description}</p>}

      <strong className="price">{formatPrice(dish.price)}</strong>

      {!isAdmin && (
        <div className="actions">
          <QuantityControl
            quantity={quantity}
            onIncrease={() => setQuantity(prev => Math.min(MAX_QUANTITY, prev + 1))}
            onDecrease={() => setQuantity(prev => (prev > 1 ? prev - 1 : 1))}
          />
          <button type="button" className="include" onClick={handleInclude}>incluir</button>
        </div>
      )}
    </Container>
  );
}
