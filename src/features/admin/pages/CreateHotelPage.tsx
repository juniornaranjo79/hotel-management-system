import { useNavigate } from "react-router";
import { useCreateHotel } from "../hooks/useCreateHotel.ts";
import HotelForm from "../components/HotelForm.tsx";

export const CreateHotelPage = () => {
  const navigate = useNavigate();
  const { form, onSubmit, isLoading } = useCreateHotel();

  return (
    <section>
      <h1>Registrar hotel</h1>
      <HotelForm
        form={form}
        onSubmit={onSubmit}
        isLoading={isLoading}
        onCancel={() => navigate("/admin")}
        submitLabel="Crear hotel"
      />
    </section>
  );
};
