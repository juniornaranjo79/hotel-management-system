import { useNavigate } from "react-router";
import { useEditRoom } from "../hooks/useEditRoom.ts";
import { RoomForm } from "../components/RoomForm.tsx";

export const EditRoomPage = () => {
  const navigate = useNavigate();
  const { form, onSubmit, isLoading, hotelId, notFound } = useEditRoom();

  if (notFound) return <p>Habitación no encontrada.</p>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1>Editar hotel</h1>
      <RoomForm
        form={form}
        onSubmit={onSubmit}
        isLoading={isLoading}
        onCancel={() => navigate(`/admin/hotels/${hotelId}/rooms`)}
      />
    </div>
  );
};
