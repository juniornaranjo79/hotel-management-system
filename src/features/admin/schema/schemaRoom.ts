import { z } from "zod";

export const ROOM_TYPES = ["Sencilla", "Doble", "Suite"] as const;

export const roomSchema = z.object({
  type: z.enum(ROOM_TYPES, {
    message: "Selecciona un tipo de habitación válido",
  }),
  basePrice: z.number().min(1, "El precio base debe ser mayor a 0"),
  tax: z
    .number()
    .min(0, "El impuesto no puede ser negativo")
    .max(100, "Maximo 100%"),
  location: z.string().min(2, "La ubicación es obligatoria (ej. Piso 3)"),
  isActive: z.boolean(),
});

export type RoomFormData = z.infer<typeof roomSchema>;
