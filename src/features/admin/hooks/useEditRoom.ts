import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { roomSchema, type RoomFormData } from "../schema/schemaRoom.ts";
import { useHotelStore } from "../../../store/useHotelStore";

export const useEditRoom = () => {
  const { hotelId, roomId } = useParams<{ hotelId: string; roomId: string }>();
  const navigate = useNavigate();
  const { hotels, updateRoomInHotel, isLoading } = useHotelStore();

  const hotelToEdit = hotels.find((hotel) => hotel.id === hotelId);
  const roomToEdit = hotelToEdit?.rooms?.find((room) => room.id === roomId);

  const form = useForm<RoomFormData>({
    resolver: zodResolver(roomSchema),
    defaultValues: { basePrice: 0, tax: 0, location: "", type: "Sencilla" },
  });

  useEffect(() => {
    if (roomToEdit) {
      form.reset({
        basePrice: roomToEdit.basePrice,
        tax: roomToEdit.tax,
        location: roomToEdit.location,
        type: roomToEdit.type,
      });
    }
  }, [roomToEdit, form]);

  const onSubmit = async (data: RoomFormData) => {
    console.log("datos del formulario", data);
    if (!hotelId || !roomId) return;
    try {
      await updateRoomInHotel(hotelId, roomId, data);
      navigate(`/admin/hotels/${hotelId}/rooms`);
    } catch (error) {
      console.error("Error al actualizar el hotel", error);
    }
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isLoading,
    hotelId,
    notFound: !hotelToEdit && !isLoading,
  };
};
