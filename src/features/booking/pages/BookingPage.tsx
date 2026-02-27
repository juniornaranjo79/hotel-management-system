import { useParams, useNavigate } from "react-router";
import { useHotelStore } from "../../../store/useHotelStore";
import { GuestForm } from "../components/GuestForm";

export const BookingPage = () => {
  const { hotelId, roomId } = useParams<{ hotelId: string; roomId: string }>();
  const navigate = useNavigate();
  const { hotels } = useHotelStore();

  const hotel = hotels.find((hotel) => hotel.id === hotelId);
  const room = hotel?.rooms?.find((room) => room.id === roomId);

  if (!hotel || !room) return <p>Información de reserva no válida.</p>;

  return (
    <main style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <header
        style={{
          marginBottom: "30px",
          borderBottom: "2px solid #eee",
          paddingBottom: "10px",
        }}
      >
        <h1>Finalizar mi Reserva</h1>
        <div
          style={{
            backgroundColor: "#f8f9fa",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <p>
            <strong>Hotel:</strong> {hotel.name} ({hotel.city})
          </p>
          <p>
            <strong>Habitación:</strong> {room.type} - {room.location}
          </p>
          <p style={{ fontSize: "1.2rem", color: "#28a745" }}>
            <strong>Total a pagar:</strong> $
            {(
              room.basePrice +
              (room.basePrice * room.tax) / 100
            ).toLocaleString()}
          </p>
        </div>
      </header>

      <section>
        <h2>Información de los Huéspedes</h2>
        <p style={{ color: "#666", marginBottom: "20px" }}>
          Por favor, completa los datos de las personas que se hospedarán.
        </p>

        {/* Aquí conectamos el formulario complejo de huéspedes */}
        <GuestForm
          hotelId={hotelId!}
          roomId={roomId!}
          onCancel={() => navigate(-1)}
        />
      </section>
    </main>
  );
};
