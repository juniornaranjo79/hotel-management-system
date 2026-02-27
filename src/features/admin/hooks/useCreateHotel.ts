import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { hotelSchema, type HotelFormData } from "../schema/hotelSchema";
import { useNavigate } from "react-router";
import { useHotelStore } from "../../../store/useHotelStore";

export const useCreateHotel = () => {
  const navigate = useNavigate();
  const { addHotel, isLoading } = useHotelStore();

  const form = useForm<HotelFormData>({
    resolver: zodResolver(hotelSchema),
    defaultValues: {
      name: "",
      country: "",
      city: "",
      description: "",
    },
  });

  const onSubmit = async (data: HotelFormData) => {
    console.log("datos del formulario", data);
    try {
      await addHotel(data);
      console.log("Hotel creado exitosamente", data);
      navigate("/admin");
    } catch (error) {
      console.error("Error al crear el hotel", error);
    }
  };
  return { form, onSubmit: form.handleSubmit(onSubmit), isLoading };
};
