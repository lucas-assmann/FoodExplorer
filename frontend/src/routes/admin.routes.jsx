import { Route, Routes } from "react-router-dom";

import { Dish } from "../pages/Dish";
import { Home } from "../pages/Home";
import { Menu } from "../pages/Menu";
import { New } from "../pages/New";
import { Update } from "../pages/Update";
import { Orders } from "../pages/Orders";
import { Search } from "../pages/Search";

export function AdminRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/dishes/:id" element={<Dish />} />
      <Route path="/new" element={<New />} />
      <Route path="/dishes/update/:id" element={<Update />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/search" element={<Search />} />
    </Routes>
  )
}