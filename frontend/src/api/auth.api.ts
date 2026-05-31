/* eslint-disable no-useless-catch */
import axios from "axios";
import type { LoginDTO, RegisterDTO } from "../types/types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});
export const login = async (data: LoginDTO) => {
  try {
    const response = await api.post("/auth/login", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const register = async (data: RegisterDTO) => {
  try {
    const response = await api.post("/auth/register", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};
