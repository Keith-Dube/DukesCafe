import { createContext } from "react";
import type { CartItem } from "../types/cartTypes";

export type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => Promise<void>;
  increase: (id: number) => Promise<void>;
  decrease: (id: number) => Promise<void>;
  removeItem: (id: number) => Promise<void>;
  total: number;
};

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);