import { createContext, useContext } from "react";

// Valor usado fora do CartProvider (o admin não tem carrinho): tudo vazio.
const EMPTY_CART = {
  items: [],
  count: 0,
  total: 0,
  add: () => {},
  setQuantity: () => {},
  remove: () => {},
  clear: () => {},
  isOpen: false,
  open: () => {},
  close: () => {},
};

// O CartProvider (em src/providers) preenche este contexto.
const CartContext = createContext(EMPTY_CART);

function useCart() {
  return useContext(CartContext);
}

export { CartContext, useCart };
