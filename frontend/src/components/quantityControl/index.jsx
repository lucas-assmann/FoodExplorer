import { FiMinus, FiPlus } from "react-icons/fi";
import { useAuth } from "../../hooks/auth";
import { USER_ROLE } from "../../utils/roles";
import { Container } from "./styles";

export function QuantityControl({ quantity, onIncrease, onDecrease }) {
  const { user } = useAuth();

  if (user.role !== USER_ROLE.USER) {
    return null;
  }

  return (
    <Container>
      <button type="button" onClick={onDecrease} aria-label="Diminuir quantidade">
        <FiMinus size={18} />
      </button>
      <span className="quantity" aria-live="polite">{quantity}</span>
      <button type="button" onClick={onIncrease} aria-label="Aumentar quantidade">
        <FiPlus size={18} />
      </button>
    </Container>
  );
}
