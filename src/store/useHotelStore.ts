import { create } from "zustand";
import type { Hotel } from "../types/hotel.ts";
import { hotelService } from "../features/admin/hotels/services/hotelService.ts";
import type { RoomFormData } from "../features/admin/schema/schemaRoom.ts";

export type CreateHotelInput = Omit<Hotel, "id" | "rooms" | "isActive">;

interface HotelState {
  hotels: Hotel[];
  isLoading: boolean;
  error: string | null;

  fetchHotels: () => Promise<void>;
  addHotel: (hotel: Omit<Hotel, "id" | "isActive" | "rooms">) => Promise<void>;
  updateHotel: (id: string, updates: Partial<Hotel>) => Promise<void>;
  toggleHotelStatus: (id: string, status: boolean) => Promise<void>;
  addRoomToHotel: (hotelId: string, roomdate: RoomFormData) => Promise<void>;
  updateRoomInHotel: (
    hotelId: string,
    roomId: string,
    updates: RoomFormData,
  ) => Promise<void>;
  toggleRoom: (
    hotelId: string,
    roomId: string,
    status: boolean,
  ) => Promise<void>;
}

export const useHotelStore = create<HotelState>((set) => ({
  //estado
  hotels: [],
  isLoading: false,
  error: null,

  //acciónes
  fetchHotels: async () => {
    set({ isLoading: true });
    try {
      const hotels = await hotelService.getAll();
      set({ hotels, isLoading: false });
    } catch (error) {
      set({ error: "Error al cargar hoteles", isLoading: false });
      throw error;
    }
  },
  addHotel: async (newHotelData) => {
    set({ isLoading: true });
    const newHotel = await hotelService.create(newHotelData);
    set((state) => ({ hotels: [...state.hotels, newHotel], isLoading: false }));
  },

  updateHotel: async (id, updates) => {
    set({ isLoading: true });
    try {
      await hotelService.update(id, updates);
      set((state) => ({
        hotels: state.hotels.map((hotel) =>
          hotel.id === id ? { ...hotel, ...updates } : hotel,
        ),
        isLoading: false,
      }));
    } catch (error) {
      set({ isLoading: false, error: "Error al actualizar" });
      throw error;
    }
  },

  toggleHotelStatus: async (id, status) => {
    await hotelService.update(id, { isActive: status });
    set((state) => ({
      hotels: state.hotels.map((hotel) =>
        hotel.id === id ? { ...hotel, isActive: status } : hotel,
      ),
    }));
  },

  addRoomToHotel: async (hotelId, roomData) => {
    set({ isLoading: true });
    try {
      const newRoom = await hotelService.addRoom(hotelId, roomData);

      set((state) => ({
        hotels: state.hotels.map((hotel) =>
          hotel.id === hotelId
            ? { ...hotel, rooms: [...(hotel.rooms || []), newRoom] }
            : hotel,
        ),
        isLoading: false,
      }));
    } catch (error) {
      set({ isLoading: false, error: "Error al añadir habitación" });
      throw error;
    }
  },

  updateRoomInHotel: async (hotelId, roomId, updates) => {
    set({ isLoading: true });
    try {
      set((state) => ({
        hotels: state.hotels.map((hotel) => {
          if (hotel.id === hotelId) {
            return {
              ...hotel,
              rooms: hotel.rooms.map((room) =>
                room.id === roomId ? { ...room, ...updates } : room,
              ),
            };
          }
          return hotel;
        }),
        isLoading: false,
      }));
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  toggleRoom: async (hotelId, roomId, status) => {
    set((state) => ({
      hotels: state.hotels.map((hotel) => {
        if (hotel.id === hotelId) {
          return {
            ...hotel,
            rooms: hotel.rooms.map((room) =>
              room.id === roomId ? { ...room, isActive: status } : room,
            ),
          };
        }
        return hotel;
      }),
    }));
  },
}));
