import { Link, useNavigate } from "react-router-dom";
import { FiEdit2 } from "react-icons/fi";

import { FavoriteButton } from "../favoriteButton";
import { useAuth } from "../../hooks/auth";
import { useCart } from "../../hooks/cart";
import { useToast } from "../../hooks/toast";
import { USER_ROLE } from "../../utils/roles";
import { formatPrice, photoUrl } from "../../utils/format";
import { Container } from "./styles";

// Card de um prato no carrossel. O "Incluir" põe 1 unidade no pedido;
// a quantidade se ajusta na página do prato ou no carrinho.
export function DishCard({ dish }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const cart = useCart();
  const toast = useToast();

  const isAdmin = user.role === USER_ROLE.ADMIN;

  function handleInclude() {
    cart.add(dish, 1);
    toast.success(`${dish.name} no pedido.`);
  }

  return (
    <Container>
      <Link to={`/dishes/${dish.id}`} className="photo" tabIndex={-1} aria-hidden="true">
        <img src={photoUrl(dish.photo)} alt="" loading="lazy" />
      </Link>

      <div className="body">
        <h3><Link to={`/dishes/${dish.id}`}>{dish.name}</Link></h3>

        {dish.description && <p className="description">{dish.description}</p>}

        <div className="buy">
          <strong className="price">{formatPrice(dish.price)}</strong>

          {isAdmin ? (
            <button
              type="button"
              className="edit"
              onClick={() => navigate(`/dishes/update/${dish.id}`)}
              aria-label={`Editar ${dish.name}`}
            >
              <FiEdit2 />
            </button>
          ) : (
            <>
              <FavoriteButton dish={dish} />
              <button type="button" className="include" onClick={handleInclude}>
                Incluir
              </button>
            </>
          )}
        </div>
      </div>
    </Container>
  );
}
