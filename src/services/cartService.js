import api from "./api";

const API_BASE_URL = process.env.REACT_APP_API_URL;

export const updateCart = (cartId, quantity, totalPrice) => {
  return api.put(`${API_BASE_URL}/cart/${cartId}`, {
    quantity,
    totalPrice
  });
};
