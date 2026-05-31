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
