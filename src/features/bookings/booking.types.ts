export type BookingStatus = 'unconfirmed' | 'checked-in' | 'checked-out';

export type Booking = {
  id: number;
  created_at: string;
  startDate: string;
  endDate: string;
  numNights: number;
  numGuests: number;
  totalPrice: number;
  status: BookingStatus;
  guests: { fullName: string; email: string };
  cabins: { name: string };
};
