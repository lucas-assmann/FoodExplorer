import { Routes, Route } from "react-router-dom";

import { CartProvider } from "../providers/CartProvider";
import { FavoritesProvider } from "../providers/FavoritesProvider";
import { CartDrawer } from "../components/cartDrawer";
import { Home } from "../pages/Home";
import { Menu } from "../pages/Menu";
import { Dish } from "../pages/Dish";
import { Cart } from "../pages/Cart";
import { Orders } from "../pages/Orders";
import { Favorites } from "../pages/Favorites";
import { Search } from "../pages/Search";
import { Profile } from "../pages/Profile";

export function UserRoutes() {
  return (
    <CartProvider>
      <FavoritesProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/dishes/:id" element={<Dish />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/search" element={<Search />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <CartDrawer />
      </FavoritesProvider>
    </CartProvider>
  )
}
