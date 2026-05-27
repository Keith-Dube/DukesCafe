import { useEffect, useState } from "react";
import { getMenuItems } from "../api/menuApi";
import {MenuItem} from "../components/MenuItem";

type MenuItemType = {
  id: number;
  name: string;
  description: string;
  price: number;
};

export default function MenuPage() {
  const [items, setItems] = useState<MenuItemType[]>([]);

  useEffect(() => {
    getMenuItems().then(setItems);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Duke’s Café Menu</h1>

      <div style={{ display: "grid", gap: "10px" }}>
        {items.map((item) => (
          <MenuItem
            id={item.id}
            name={item.name}
            description={item.description}
            price={item.price}          />
        ))}
      </div>
    </div>
  );
}