import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const createBooking = async (data: {
  clientId: number;
  barberId: number;
  serviceId: number;
  bookingDate: string;
}) => {
  const response = await api.post("/bookings", data);
  return response.data;
};

export const getBookingsByClient = async (clientId: number) => {
  const response = await api.get(`/bookings/client/${clientId}`);
  return response.data;
};
