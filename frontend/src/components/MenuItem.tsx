import React from "react";
import { useCart } from "../hook/useCart";

interface MenuItemProps {
  id: number;
  name: string;
  description?: string;
  price: number;
  image?: string;
}

export const MenuItem: React.FC<MenuItemProps> = ({
  id,
  name,
  description,
  price,
  image,
}) => {
  const { items, addItem, decrease, removeItem } = useCart();

  const cartItem = items.find((i) => i.id === id);
  const quantity = cartItem?.quantity ?? 0;

  return (
    <div className="flex flex-col md:flex-row overflow-hidden bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition-all w-full max-w-2xl">

      {/* IMAGE */}
      <div className="md:w-2/5 h-48 bg-gray-100">
        <img
          src={image ?? "https://via.placeholder.com/300"}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="p-6 md:w-3/5 flex flex-col h-full">

        {/* TOP */}
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-sm text-gray-500 mt-2">
            {description ?? "No description available"}
          </p>
        </div>

        {/* MIDDLE (quantity display) */}
        <div className="flex-1 flex items-center justify-center">
          {quantity > 0 && (
            <span className="text-5xl font-extrabold">
              {quantity}
            </span>
          )}
        </div>

        {/* BOTTOM */}
        <div className="flex items-center justify-between pt-4">

          <span className="text-xl font-bold">
            R {price.toFixed(2)}
          </span>

          <div className="flex border rounded-lg overflow-hidden">

            {/* minus */}
            <button
              onClick={() => decrease(id)}
              className="p-2 hover:bg-gray-100"
            >
              −
            </button>

            {/* plus */}
            <button
              onClick={() => addItem({ id, name, price })}
              className="p-2 hover:bg-gray-100"
            >
              +
            </button>

            {/* trash */}
            <button
              onClick={() => removeItem(id)}
              className="p-2 text-red-600 hover:bg-red-50"
            >
              🗑
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}