export interface Barber {
  id: number;
  userId: number;
  bio: string;
  avatarUrl: string;
  createdAt: string;
}

export type CreateBarberDTO = Omit<Barber, 'id' | 'createdAt'>;
