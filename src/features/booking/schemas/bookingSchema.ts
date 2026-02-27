import * as z from "zod";

export const guestSchema = z.object({
  fullName: z.string().min(5, "Nombre completo requerido"),
  birthDate: z.string().min(1, "Fecha de nacimiento requerida"),
  gender: z.enum(["Masculino", "Femenino", "Otro"], {
    message: "Selecciona un género",
  }),
  docType: z.enum(["CC", "CE", "Pasaporte"], {
    message: "Tipo de documento requerido",
  }),
  docNumber: z.string().min(5, "Número de documento inválido"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(7, "Teléfono inválido"),
});

export const bookingFormSchema = z.object({
  guests: z.array(guestSchema).min(1, "Debe haber al menos un huésped"),
});

export type BookingFormData = z.infer<typeof bookingFormSchema>;
