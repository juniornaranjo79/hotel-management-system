import { useNavigate, useParams } from "react-router";
import { useHotelStore } from "../../../store/useHotelStore.ts";

export const HotelRoomsPage = () => {
  const { hotelId } = useParams<{ hotelId: string }>();
  const navigate = useNavigate();

  // Extraemos datos y acciones del store
  const { hotels, toggleRoom, isLoading } = useHotelStore();

  // Buscamos el hotel por ID
  const hotel = hotels.find((hotel) => hotel.id === hotelId);

  if (!hotel) {
    return (
      <section>
        <p>Error: Hotel no encontrado</p>
        <button onClick={() => navigate("/admin")}>Volver a Hoteles</button>
      </section>
    );
  }

  return (
    <main>
      <header>
        <button onClick={() => navigate("/admin")}>
          &larr; Volver a la lista de hoteles
        </button>
        <h1>{hotel.name}</h1>
        <p>Administración de Habitaciones</p>
      </header>

      <section>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2>Listado de Habitaciones</h2>
          <button
            onClick={() => navigate(`/admin/hotels/${hotelId}/rooms/new`)}
            style={{ padding: "10px 20px", cursor: "pointer" }}
          >
            + Agregar Nueva Habitación
          </button>
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "10px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f4f4f4", textAlign: "left" }}>
              <th style={{ border: "1px solid #ddd", padding: "12px" }}>
                Tipo
              </th>
              <th style={{ border: "1px solid #ddd", padding: "12px" }}>
                Ubicación
              </th>
              <th style={{ border: "1px solid #ddd", padding: "12px" }}>
                Costo Base
              </th>
              <th style={{ border: "1px solid #ddd", padding: "12px" }}>
                Impuestos
              </th>
              <th style={{ border: "1px solid #ddd", padding: "12px" }}>
                Estado
              </th>
              <th style={{ border: "1px solid #ddd", padding: "12px" }}>
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {hotel.rooms && hotel.rooms.length > 0 ? (
              hotel.rooms.map((room) => (
                <tr key={room.id} style={{ opacity: room.isActive ? 1 : 0.6 }}>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    <strong>{room.type}</strong>
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    {room.location}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    ${room.basePrice}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    {room.tax}%
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    {room.isActive ? "Disponible" : "Inhabilitada"}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                    <button
                      onClick={() =>
                        navigate(
                          `/admin/hotels/${hotelId}/rooms/edit/${room.id}`,
                        )
                      }
                      style={{ cursor: "pointer" }}
                    >
                      Editar
                    </button>
                    <button
                      disabled={isLoading}
                      onClick={() =>
                        toggleRoom(hotel.id, room.id, !room.isActive)
                      }
                      style={{
                        color: room.isActive ? "red" : "green",
                        cursor: "pointer",
                      }}
                    >
                      {room.isActive ? "Deshabilitar" : "Habilitar"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No hay habitaciones registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
};
