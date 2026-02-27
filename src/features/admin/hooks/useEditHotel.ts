import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { hotelSchema, type HotelFormData } from "../schema/hotelSchema.ts";
import { useHotelStore } from "../../../store/useHotelStore";
import { useNavigate, useParams } from "react-router";
import type { Hotel } from "../../../types/hotel.ts";

export const useEditHotel = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hotels, updateHotel, isLoading } = useHotelStore();

  const hotelToEdit = hotels.find((hotel: Hotel) => hotel.id === id);

  const form = useForm<HotelFormData>({
    resolver: zodResolver(hotelSchema),
    defaultValues: { name: "", city: "", description: "" },
  });

  useEffect(() => {
    if (hotelToEdit) {
      form.reset({
        name: hotelToEdit.name,
        country: hotelToEdit.country,
        city: hotelToEdit.city,
        description: hotelToEdit.description,
      });
    }
  }, [hotelToEdit, form]);

  const onSubmit = async (data: HotelFormData) => {
    console.log("datos del formulario", data);
    if (!id) return;
    try {
      await updateHotel(id, data);
      navigate("/admin");
    } catch (error) {
      console.error("Error al actualizar el hotel", error);
    }
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isLoading,
    notFound: !hotelToEdit && !isLoading,
  };
};
