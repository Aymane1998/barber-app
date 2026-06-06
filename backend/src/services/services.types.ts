export interface Service {
  id: number;
  barberId: number;
  name: string;
  duration: number;
  price: number;
  createdAt: string;
}

export type CreateServiceDTO = Omit<Service, 'id' | 'createdAt'>;
