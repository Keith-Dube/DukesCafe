import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMenuItems } from "../api/menuApi";
import { MenuItem } from "../components/MenuItem";
import { useCart } from "../hook/useCart";

// Images
import EspressoImg from "../images/menuItems/Espresso.jpg";
import AmericanoImg from "../images/menuItems/Americano.jpg";
import LatteImg from "../images/menuItems/Latte.jpg";
import CappuccinoImg from "../images/menuItems/Cappuccino.jpg";
import FlatWhiteImg from "../images/menuItems/Flat White.jpg";
import MochaImg from "../images/menuItems/Mocha.jpg";
import MacchiatoImg from "../images/menuItems/Macchiato.jpg";
import IcedCoffeeImg from "../images/menuItems/Iced Coffee.jpg";
import HotChocolateImg from "../images/menuItems/Hot Chocolate.jpg";
import ChaiLatteImg from "../images/menuItems/Chai Latte.jpg";

type MenuItemType = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
};

const imageMap: Record<string, string> = {
  "Espresso.jpg": EspressoImg,
  "Americano.jpg": AmericanoImg,
  "Latte.jpg": LatteImg,
  "Cappuccino.jpg": CappuccinoImg,
  "Flat White.jpg": FlatWhiteImg,
  "Mocha.jpg": MochaImg,
  "Macchiato.jpg": MacchiatoImg,
  "Iced Coffee.jpg": IcedCoffeeImg,
  "Hot Chocolate.jpg": HotChocolateImg,
  "Chai Latte.jpg": ChaiLatteImg,
};

const getImage = (imagePath: string) => {
  const fileName = imagePath.split("/").pop() || "";
  return imageMap[fileName] || imagePath;
};

export default function MenuPage() {
  const [items, setItems] = useState<MenuItemType[]>([]);
  const { items: cartItems, total } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    getMenuItems().then((fetchedItems) => {
      setItems(
        fetchedItems.map((item: MenuItemType) => ({
          ...item,
          image: getImage(item.image),
        }))
      );
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">

      {/* FIXED HEADER */}
      <div className="fixed top-0 left-0 w-full bg-white border-b shadow-sm z-50 p-5">
        <h1 className="text-2xl font-bold text-center">
          Duke's Café Menu
        </h1>
      </div>

      {/* CONTENT AREA (push down + up to avoid overlap) */}
      <div className="flex-1 pt-20 pb-24 flex flex-col items-center">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl">
          {items.map((item) => (
            <MenuItem key={item.id} {...item} />
          ))}
        </div>
      </div>

      {/* FIXED CHECKOUT BAR */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg p-4 flex justify-between items-center z-50">
          <div className="font-semibold">
            Items: {cartItems.length} | Total: R {total.toFixed(2)}
          </div>

          <button
            onClick={() => navigate("/cart")}
            className="bg-black text-white px-5 py-2 rounded-lg hover:scale-105 transition"
          >
            Proceed to Cart
          </button>
        </div>
      )}
    </div>
  );
}