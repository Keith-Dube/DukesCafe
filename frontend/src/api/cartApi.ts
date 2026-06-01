import axios from "axios";

const BASE_URL = "http://localhost:8080/api/cart";

const config = {
  withCredentials: true,
};

export const getCart = async () => {
  const res = await axios.get(BASE_URL, config);
  return res.data;
};

export const addItem = async (item: CartItem) => {
  const response = await axios.post(
    "http://localhost:8080/api/cart/add",
    item,
    { withCredentials: true }
  );

  return response.data;
};

export const decreaseItem = async (id: number) => {
  const response = await axios.post(
    `http://localhost:8080/api/cart/decrease/${id}`,
    {},
    { withCredentials: true }
  );

  return response.data;
};

export const increaseItem = async (id: number) => {
  const response = await axios.post(
    `http://localhost:8080/api/cart/increase/${id}`,
    {},
    { withCredentials: true }
  );

  return response.data;
};

export const removeItem = async (id: number) => {
  const response = await axios.delete(
    `http://localhost:8080/api/cart/remove/${id}`,
    { withCredentials: true }
  );

  return response.data;
};;