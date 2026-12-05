import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiTrash2, FiX } from "react-icons/fi";

import { useCart } from "../../hooks/cart";
import { formatPrice, photoUrl } from "../../utils/format";
import { describeCartChanges } from "../../utils/cartChanges";
import { MAX_QUANTITY } from "../../providers/CartProvider";

import { Button } from "../button";
import { QuantityControl } from "../quantityControl";
import { Overlay, Panel } from "./styles";

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

// Sacola lateral, como a do iFood: abre ao incluir um prato ou no botão
// "Pedidos". Daqui o cliente ajusta as quantidades e segue para o pagamento.
export function CartDrawer() {
  const { items, total, count, setQuantity, remove, sync, isOpen, close } = useCart();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const [changes, setChanges] = useState([]);

  // Fecha ao trocar de página (inclusive pelo "Ir para o pagamento").
  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!isOpen) return undefined;

    // Guarda quem tinha o foco para devolver ao fechar.
    const previous = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    // Confere preços e pratos excluídos com o back, como a página do carrinho.
    sync()
      .then(result => setChanges(describeCartChanges(result)))
      .catch(() => {});

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        close();
        return;
      }

      // Mantém o Tab dentro da sacola enquanto ela está aberta.
      if (event.key === "Tab" && panelRef.current) {
        const focusable = [...panelRef.current.querySelectorAll(FOCUSABLE)];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      setChanges([]);
      previous?.focus?.();
    };
  }, [isOpen, close, sync]);

  if (!isOpen) return null;

  return (
    <>
      <Overlay onClick={close} aria-hidden="true" />
      <Panel ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <header>
          <h2 id="cart-drawer-title">Seu pedido</h2>
          <button type="button" ref={closeRef} className="close" onClick={close} aria-label="Fechar o pedido">
            <FiX />
          </button>
        </header>

        {changes.length > 0 && (
          <div className="notice" role="status">
            {changes.map(message => <p key={message}>{message}</p>)}
          </div>
        )}

        {items.length === 0 ? (
          <div className="empty">
            <p>Seu pedido está vazio.</p>
            <button type="button" className="link" onClick={close}>Ver o cardápio</button>
          </div>
        ) : (
          <>
            <ul className="items">
              {items.map(item => (
                <li key={item.dish_id}>
                  <img src={photoUrl(item.photo)} alt="" />
                  <div className="info">
                    <strong>{item.name}</strong>
                    <span className="price">{formatPrice(item.price * item.quantity)}</span>
                    <QuantityControl
                      quantity={item.quantity}
                      onIncrease={() => setQuantity(item.dish_id, Math.min(MAX_QUANTITY, item.quantity + 1))}
                      onDecrease={() => setQuantity(item.dish_id, item.quantity - 1)}
                    />
                  </div>
                  <button
                    type="button"
                    className="remove"
                    onClick={() => remove(item.dish_id)}
                    aria-label={`Remover ${item.name} do pedido`}
                  >
                    <FiTrash2 />
                  </button>
                </li>
              ))}
            </ul>

            <footer>
              <p className="total">
                <span>Total ({count} {count === 1 ? "item" : "itens"})</span>
                <strong>{formatPrice(total)}</strong>
              </p>
              <Button title="Ir para o pagamento" onClick={() => navigate("/cart")} />
              <button type="button" className="link" onClick={close}>Continuar escolhendo</button>
            </footer>
          </>
        )}
      </Panel>
    </>
  );
}
