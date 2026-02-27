import { mockClient } from "../../../../api/mockClient";
import type { Hotel, Room } from "../../../../types/hotel";
import type { RoomFormData } from "../../schema/schemaRoom";

export const hotelService = {
  async getAll() {
    return await mockClient.getHotels();
  },

  async create(hotel: Omit<Hotel, "id" | "isActive" | "rooms">) {
    const hotels = await mockClient.getHotels();
    const newHotel: Hotel = {
      ...hotel,
      id: crypto.randomUUID(),
      rooms: [],
      isActive: true,
    };
    await mockClient.saveHotels([...hotels, newHotel]);
    return newHotel;
  },

  async update(id: string, updates: Partial<Hotel>) {
    const hotels = await mockClient.getHotels();
    const updated = hotels.map((hotel) =>
      hotel.id === id ? { ...hotel, ...updates } : hotel,
    );
    await mockClient.saveHotels(updated);
    return updated.find((hotel) => hotel.id === id);
  },
  async addRoom(hotelId: string, room: RoomFormData): Promise<Room> {
    const hotels = await mockClient.getHotels();
    const hotelIndex = hotels.findIndex((hotel) => hotel.id === hotelId);
    if (hotelIndex === -1) {
      throw new Error("Hotel no encontrado para asignar la habitación");
    }
    const newRoom: Room = {
      ...room,
      id: crypto.randomUUID(),
      hotelId,
      isActive: true,
    };
    const updatedHotel: Hotel = {
      ...hotels[hotelIndex],
      rooms: [...(hotels[hotelIndex].rooms || []), newRoom],
    };
    const newHotels = [...hotels];
    newHotels[hotelIndex] = updatedHotel;
    await mockClient.saveHotels(newHotels);
    return newRoom;
  },
};
