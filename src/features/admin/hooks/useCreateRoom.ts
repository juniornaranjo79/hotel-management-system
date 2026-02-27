import { useNavigate, useParams } from "react-router";
import { useHotelStore } from "../../../store/useHotelStore";
import { useForm } from "react-hook-form";
import { type RoomFormData, roomSchema } from "../schema/schemaRoom";
import { zodResolver } from "@hookform/resolvers/zod";

export const useCreateRoom = () => {
  const { hotelId } = useParams<{ hotelId: string }>();
  const navigate = useNavigate();
  const { addRoomToHotel, isLoading } = useHotelStore();

  const form = useForm<RoomFormData>({
    resolver: zodResolver(roomSchema),
    defaultValues: {
      basePrice: 0,
      tax: 0,
      location: "",
      type: "Sencilla",
      isActive: true,
    },
  });
  const onSubmit = async (data: RoomFormData) => {
    if (!hotelId) return;
    try {
      await addRoomToHotel(hotelId, data);
      console.log("Habitación agregada", data);
      navigate(`/admin/hotels/${hotelId}/rooms`);
    } catch (error) {
      console.error("Error al guardar habitación", error);
    }
  };

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isLoading,
    hotelId,
  };
};
