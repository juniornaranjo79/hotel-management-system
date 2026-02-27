import { useParams, useNavigate } from "react-router";
import { useHotelStore } from "../../../store/useHotelStore";

export const HotelDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hotels } = useHotelStore();
  const hotel = hotels.find((hotel) => hotel.id === id);

  if (!hotel) return <p>Hotel no encontrado</p>;

  return (
    <main style={{ padding: "20px" }}>
      <button onClick={() => navigate(-1)}>&larr; Volver</button>
      <h1>{hotel.name}</h1>
      <p>{hotel.description}</p>

      <h2>Habitaciones disponibles</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#eee" }}>
            <th>Tipo</th>
            <th>Ubicación</th>
            <th>Precio por noche</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {hotel.rooms
            ?.filter((room) => room.isActive)
            .map((room) => (
              <tr key={room.id}>
                <td>{room.type}</td>
                <td>{room.location}</td>
                <td>
                  ${room.basePrice + (room.basePrice * room.tax) / 100}{" "}
                  (Impuestos inc.)
                </td>
                <td>
                  <button
                    onClick={() => navigate(`/booking/${hotel.id}/${room.id}`)}
                  >
                    Reservar ahora
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </main>
  );
};
