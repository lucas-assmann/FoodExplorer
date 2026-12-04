import { useEffect, useMemo, useState } from "react";
import { CartContext } from "../hooks/cart";
import { useAuth } from "../hooks/auth";

export const MAX_QUANTITY = 99;

function storageKey(userId) {
  return `@foodexplorer:cart:${userId}`;
}

// Só aceita itens com o formato esperado: o localStorage pode ter lixo.
function loadCart(userId) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(userId)));

    if (!Array.isArray(saved)) return [];

    return saved.filter(item =>
      Number.isInteger(item?.dish_id) &&
      Number.isInteger(item?.quantity) &&
      item.quantity >= 1 &&
      typeof item.name === "string"
    );
  } catch {
    return [];
  }
}

function clampQuantity(quantity) {
  return Math.min(MAX_QUANTITY, Math.max(1, quantity));
}

// Carrinho do cliente, guardado no navegador e separado por usuário.
// O preço daqui é só para mostrar: no pedido, o back usa o preço do banco.
function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState(() => loadCart(user.id));

  useEffect(() => {
    localStorage.setItem(storageKey(user.id), JSON.stringify(items));
  }, [user.id, items]);

  const value = useMemo(() => {
    function add(dish, quantity) {
      setItems(current => {
        const existing = current.find(item => item.dish_id === dish.id);

        if (existing) {
          return current.map(item => item.dish_id === dish.id
            ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
            : item);
        }

        return [...current, {
          dish_id: dish.id,
          name: dish.name,
          price: Number(dish.price),
          photo: dish.photo,
          quantity: clampQuantity(quantity),
        }];
      });
    }

    function setQuantity(dishId, quantity) {
      setItems(current => current.map(item => item.dish_id === dishId
        ? { ...item, quantity: clampQuantity(quantity) }
        : item));
    }

    function remove(dishId) {
      setItems(current => current.filter(item => item.dish_id !== dishId));
    }

    function clear() {
      setItems([]);
    }

    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalInCents = items.reduce(
      (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
      0
    );

    return { items, count, total: totalInCents / 100, add, setQuantity, remove, clear };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export { CartProvider };
