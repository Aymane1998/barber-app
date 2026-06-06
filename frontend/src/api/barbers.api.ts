/* eslint-disable no-useless-catch */
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getBarbers = async () => {
  try {
    const response = await api.get("/barbers");
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getBarberById = async (id: number) => {
  try {
    const response = await api.get(`/barbers/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
