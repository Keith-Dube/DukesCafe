import { Routes, Route } from "react-router-dom";
import MenuPage from "../pages/MenuPage";
import CartPage from "../pages/CartPage";
//import CheckoutPage from "../pages/CheckoutPage";
//import SuccessPage from "../pages/SuccessPage";
import HomePage from "../pages/HomePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/menu" element={<CartPage />} />
    </Routes>
  );
}