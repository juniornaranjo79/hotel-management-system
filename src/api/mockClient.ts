import initialHotels from "./mocks/hotels.json";
import type { Hotel } from "../types/hotel.ts";

const STORAGE_KEY = "mock_hotels_db";

export const mockClient = {
  init: () => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialHotels));
    }
  },

  getHotels: async (): Promise<Hotel[]> => {
    await delay(800);
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveHotels: async (hotels: Hotel[]): Promise<void> => {
    await delay(500);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hotels));
  },
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
