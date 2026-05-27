import { useEffect, useState } from "react";
import { getMenuItems } from "../api/menuApi";

type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number;
};

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    getMenuItems().then(setItems);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Duke’s Café Menu</h1>

      <div style={{ display: "grid", gap: "10px" }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <strong>R {item.price}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}