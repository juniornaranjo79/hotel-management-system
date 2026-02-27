import { useNavigate } from "react-router";
import { RoomForm } from "../components/RoomForm";
import { useCreateRoom } from "../hooks/useCreateRoom";

export const CreateRoomPage = () => {
  const navigate = useNavigate();
  const { form, onSubmit, isLoading, hotelId } = useCreateRoom();
  return (
    <section>
      <h1>Registrar Habitación</h1>
      <RoomForm
        form={form}
        onSubmit={onSubmit}
        isLoading={isLoading}
        onCancel={() => navigate(`/admin/hotels/${hotelId}/rooms`)}
      />
    </section>
  );
};
