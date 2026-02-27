import { useNavigate } from "react-router";
import { useSearchHotels } from "../hooks/useSearchHotels";

export const SearchPage = () => {
  const navigate = useNavigate();
  const { filters, updateFilter, filteredHotels, isValidSearch } =
    useSearchHotels();

  return (
    <main>
      <section style={{ padding: "20px", backgroundColor: "#f0f2f5" }}>
        <h1>Encuentra tu próximo destino</h1>
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="¿A dónde vas? (Ciudad)"
            value={filters.city}
            onChange={(event) => updateFilter("city", event.target.value)}
            style={{ padding: "10px", flex: 1 }}
          />
          <input
            type="date"
            value={filters.checkIn}
            placeholder="Entrada"
            onChange={(event) => updateFilter("checkIn", event.target.value)}
            style={{ padding: "10px" }}
          />
          <input
            type="date"
            value={filters.checkOut}
            onChange={(event) => updateFilter("checkOut", event.target.value)}
            style={{ padding: "8px" }}
          />
        </div>
      </section>

      <section style={{ padding: "20px" }}>
        {!isValidSearch ? (
          <p style={{ color: "#666" }}>
            Por favor, ingresa una <strong>ciudad</strong> y una{" "}
            <strong>fecha de entrada</strong> para ver hoteles disponibles.
          </p>
        ) : filteredHotels.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            {filteredHotels.map((hotel) => (
              <article
                key={hotel.id}
                style={{ border: "1px solid #ddd", padding: "15px" }}
              >
                <h3>{hotel.name}</h3>
                <p>
                  {hotel.city} - {hotel.rooms.length} habitaciones disponibles
                </p>
                <button onClick={() => navigate(`/hotel/${hotel.id}`)}>
                  Ver Hotel
                </button>
              </article>
            ))}
          </div>
        ) : (
          <p>
            No se encontraron hoteles activos en "{filters.city}" con
            habitaciones disponibles.
          </p>
        )}
      </section>
    </main>
  );
};
