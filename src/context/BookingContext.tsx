"use client";

import React, { createContext, useContext, useState } from "react";

interface BookingContextType {
  isBookingOpen: boolean;
  selectedRoom: string;
  openBookingModal: (roomName?: string) => void;
  openBookingForm: (roomName?: string) => void;
  closeBookingModal: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState("");

  const openBookingModal = (roomName?: string) => {
    // Booking form popup commented out: Book Now now opens the booking engine
    // setSelectedRoom(roomName || "");
    // setIsBookingOpen(true);
    void roomName;
    const fmt = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const checkin = new Date();
    const checkout = new Date();
    checkout.setDate(checkin.getDate() + 1);
    window.open(
      `https://letsbook.me/booking/bluelake?checkin=${fmt(checkin)}&checkout=${fmt(checkout)}&adults=2&children=0`,
      "_blank"
    );
  };

  // Opens the booking form popup (used by room cards)
  const openBookingForm = (roomName?: string) => {
    setSelectedRoom(roomName || "");
    setIsBookingOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingOpen(false);
  };

  return (
    <BookingContext.Provider
      value={{
        isBookingOpen,
        selectedRoom,
        openBookingModal,
        openBookingForm,
        closeBookingModal,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookingModal() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBookingModal must be used within a BookingProvider");
  }
  return context;
}
