import React, { useEffect, useMemo, useState } from "react";
import type { CartItem } from "../types/cartTypes";
import  { CartContext } from "../context/CartContext";
import {
  getCart,
  addItem as addItemApi,
  increaseItem as increaseApi,
  decreaseItem as decreaseApi,
  removeItem as removeItemApi,
} from "../api/cartApi";

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart ONCE from backend session
  useEffect(() => {
    getCart().then((data) => setItems(data.items ?? []));
  }, []);


const addItem = async (
  item: Omit<CartItem, "quantity">
) => {
  const updated = await addItemApi(item);
  setItems(updated.items);
};

const increase = async (id: number) => {
  const updated = await increaseApi(id);
  setItems(updated.items);
};

const decrease = async (id: number) => {
  const updated = await decreaseApi(id);
  setItems(updated.items);
};

const remove = async (id: number) => {
  const updated = await removeItemApi(id);
  setItems(updated.items);
};

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        increase,
        decrease,
        removeItem: remove,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
