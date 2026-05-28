import { createContext } from "react";
import type { CartItem } from "../types/cartTypes";

export type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: number) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  clear: () => void;
  total: number;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);