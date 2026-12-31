import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Booking } from '../types';

interface BookingsContextValue {
  bookings: Booking[];
  add: (booking: Booking) => void;
}

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  function add(booking: Booking) {
    setBookings((previous) => [booking, ...previous]);
  }

  return (
    <BookingsContext.Provider value={{ bookings, add }}>
      {children}
    </BookingsContext.Provider>
  );
}

export function useBookings(): BookingsContextValue {
  const context = useContext(BookingsContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingsProvider');
  }
  return context;
}
