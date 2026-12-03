import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiPenTool } from "react-icons/fi";

import { QuantityControl } from "../quantityControl";
import { useAuth } from "../../hooks/auth";
import { USER_ROLE } from "../../utils/roles";
import { formatPrice, photoUrl } from "../../utils/format";

// O visual do card continua o do carrossel (components/swiper/styles.js).
import { Container } from "../swiper/styles";

// Cada card tem a sua própria quantidade. Antes, um único estado era
// compartilhado por todos os cards da seção.
export function DishCard({ dish }) {
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const { user } = useAuth();

  const isAdmin = user.role === USER_ROLE.ADMIN;

  return (
    <Container>
      {isAdmin ? (
        <button
          type="button"
          className="propriety"
          onClick={() => navigate(`/dishes/update/${dish.id}`)}
          aria-label={`Editar ${dish.name}`}
        >
          <FiPenTool size={24} />
        </button>
      ) : (
        <div className="propriety"><FiHeart size={24} /></div>
      )}

      <img
        style={{ cursor: "pointer" }}
        onClick={() => navigate(`/dishes/${dish.id}`)}
        src={photoUrl(dish.photo)}
        alt={dish.name}
      />
      <h2>{dish.name}</h2>
      <span className="description">{dish.description}</span>
      <p>{formatPrice(dish.price)}</p>

      {!isAdmin && (
        <div className="select">
          <QuantityControl
            quantity={quantity}
            onIncrease={() => setQuantity(prev => prev + 1)}
            onDecrease={() => setQuantity(prev => (prev > 1 ? prev - 1 : 1))}
          />
          <button type="button" className="button-add">Incluir</button>
        </div>
      )}
    </Container>
  );
}
