import { useNavigate } from "react-router";
import { useEditHotel } from "../hooks/useEditHotel.ts";
import HotelForm from "../components/HotelForm.tsx";

export const EditHotelPage = () => {
  const navigate = useNavigate();
  const { form, onSubmit, isLoading, notFound } = useEditHotel();

  if (notFound) {
    return (
      <div>
        <h2>Hotel no encontrado</h2>
        <button onClick={() => navigate("/admin")}>Volver a la lista</button>
      </div>
    );
  }

  if (notFound) return <p>Hotel no encontrado.</p>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1>Editar hotel</h1>
      <HotelForm
        form={form}
        onSubmit={onSubmit}
        isLoading={isLoading}
        onCancel={() => navigate("/admin")}
        submitLabel="Guardar cambios"
      />
    </div>
  );
};
