import { z } from "zod";

export const hotelSchema = z.object({
  name: z
    .string()
    .min(3, "Nombre del hotel es requerido y debe ser al menos 3 caracteres"),
  country: z
    .string()
    .min(3, "El pais es requerido y debe tener al menos 3 caracteres"),
  city: z
    .string()
    .min(3, "La ciudad es requerida y debe tener al menos 3 caracteres"),
  description: z
    .string()
    .min(
      10,
      "La descripción es requerida y deber ser más detallada (min. 10 Caracteres)",
    ),
});

export type HotelFormData = z.infer<typeof hotelSchema>;
