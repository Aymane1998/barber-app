export interface Booking {
  id: number;
  clientId: number;
  barberId: number;
  serviceId: number;
  bookingDate: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
}

export type CreateBookingDTO = Omit<Booking, 'id' | 'createdAt' | 'status'>;
