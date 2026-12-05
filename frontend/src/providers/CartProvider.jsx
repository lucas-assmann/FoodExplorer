import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CartContext } from "../hooks/cart";
import { useAuth } from "../hooks/auth";
import { api } from "../services/api";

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
// O sync() traz do back o nome, o preço e a foto atuais e tira os pratos
// que saíram do cardápio.
function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState(() => loadCart(user.id));
  // Sacola lateral (CartDrawer), aberta pelo "Incluir" e pelo botão "Pedidos".
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  // Para o sync() ler os itens atuais sem ser recriado a cada mudança.
  const itemsRef = useRef(items);

  useEffect(() => {
    itemsRef.current = items;
    localStorage.setItem(storageKey(user.id), JSON.stringify(items));
  }, [user.id, items]);

  // Devolve os nomes dos pratos removidos e dos que mudaram de preço.
  const sync = useCallback(async () => {
    const current = itemsRef.current;

    if (current.length === 0) return { removed: [], repriced: [] };

    const { data } = await api.post("/orders/quote", {
      items: current.map(({ dish_id, quantity }) => ({ dish_id, quantity })),
    });

    const quoted = new Map(data.items.map(item => [item.dish_id, item]));
    const missing = new Set(data.missing_dish_ids);

    const removed = current.filter(item => missing.has(item.dish_id)).map(item => item.name);
    const repriced = current
      .filter(item => quoted.has(item.dish_id) && Number(quoted.get(item.dish_id).price) !== item.price)
      .map(item => quoted.get(item.dish_id).name);

    // A quantidade pode ter mudado durante a requisição: fica a da tela.
    setItems(latest => latest
      .filter(item => !missing.has(item.dish_id))
      .map(item => {
        const fresh = quoted.get(item.dish_id);
        return fresh
          ? { ...item, name: fresh.name, price: Number(fresh.price), photo: fresh.photo }
          : item;
      }));

    return { removed, repriced };
  }, []);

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

    return {
      items, count, total: totalInCents / 100,
      add, setQuantity, remove, clear, sync,
      isOpen, open, close,
    };
  }, [items, sync, isOpen, open, close]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export { CartProvider };
