import { useEffect, useState } from "react";
import { getMenuItems } from "../api/menuApi";
import { MenuItem } from "../components/MenuItem";

// Import all images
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

// Function to get the correct image
const getImage = (imagePath: string): string => {
  // Extract just the filename from the path
  const fileName = imagePath.split('/').pop() || '';
  // Return the imported image or fallback to the original path
  return imageMap[fileName] || imagePath;
};

export default function MenuPage() {
  const [items, setItems] = useState<MenuItemType[]>([]);

  useEffect(() => {
    getMenuItems().then((fetchedItems) => {
      // Map through items and replace image paths with imported images
      const itemsWithImages = fetchedItems.map((item: MenuItemType) => ({
        ...item,
        image: getImage(item.image)
      }));
      setItems(itemsWithImages);
    });
  }, []);

  return (
    <div className="p-5 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-6">
        Duke's Café Menu
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-5xl">
        {items.map((item) => (
          <MenuItem
            key={item.id}
            id={item.id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}