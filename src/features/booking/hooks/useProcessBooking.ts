import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import {
  bookingFormSchema,
  type BookingFormData,
} from "../schemas/bookingSchema";

interface UseBookingProps {
  hotelId: string;
  roomId: string;
}

export const useProcessBooking = ({ hotelId, roomId }: UseBookingProps) => {
  const navigate = useNavigate();
  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      guests: [
        {
          fullName: "",
          email: "",
          phone: "",
          birthDate: "",
          docNumber: "",
          docType: "CC",
          gender: "Masculino",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "guests",
  });

  const onSubmit = async (data: BookingFormData) => {
    try {
      const newBooking = {
        id: crypto.randomUUID(),
        hotelId,
        roomId,
        guests: data.guests,
        status: "Confirmada",
        createdAt: new Date().toISOString(),
      };

      const currentBookings = JSON.parse(
        localStorage.getItem("mock_bookings_db") || "[]",
      );
      localStorage.setItem(
        "mock_bookings_db",
        JSON.stringify([...currentBookings, newBooking]),
      );

      alert("¡Reserva confirmada con éxito! Revisa tu correo.");
      navigate("/search");
    } catch (error) {
      console.error("Hubo un error al procesar la reserva", error);
    }
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    fields,
    append,
    remove,
    isSubmitting: form.formState.isSubmitting,
    errors: form.formState.errors,
  };
};
