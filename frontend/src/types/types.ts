export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: "CLIENT" | "BARBER" | "ADMIN";
}

export interface AuthResponse {
  token: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface RegisterDTO {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface Service {
  id: number;
  barberId: number;
  name: string;
  duration: number;
  price: number;
  createdAt: string;
}

export interface Barber {
  id: number;
  userId: number;
  bio: string;
  avatarUrl: string;
  createdAt: string;
  user: User;
  services?: Service[];
}
