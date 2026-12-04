import { Routes, Route } from "react-router-dom";

import { CartProvider } from "../providers/CartProvider";
import { Home } from "../pages/Home";
import { Menu } from "../pages/Menu";
import { Dish } from "../pages/Dish";
import { Cart } from "../pages/Cart";
import { Orders } from "../pages/Orders";

export function UserRoutes() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/dishes/:id" element={<Dish />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </CartProvider>
  )
}
