import { type RoomFormData } from "../features/admin/schema/schemaRoom";

export interface Hotel {
  id: string;
  name: string;
  country: string;
  city: string;
  description: string;
  isActive: boolean;
  rooms: Room[];
}

export interface Room {
  id: string;
  hotelId: string;
  basePrice: number;
  tax: number;
  type: RoomFormData["type"];
  location: string;
  isActive: boolean;
}

export interface Guest {
  fullName: string;
  birthDate: string;
  gender: string;
  docType: string;
  docNumber: string;
  email: string;
  phone: string;
}

export interface Booking {
  id: string;
  hotelId: string;
  roomId: string;
  checkIn: string;
  checkOut?: string;
  guest: Guest[];
}
