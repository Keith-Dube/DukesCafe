import api from "./axios";

export const getMenuItems = async () => {
  const res = await api.get("/menu-items");
  return res.data;
};

export const getMenuItemById = async (id: number) => {
  const res = await api.get(`/menu-items/${id}`);
  return res.data;
};