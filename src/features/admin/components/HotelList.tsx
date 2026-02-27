import { useEffect } from "react";
import { useHotelStore } from "../../../store/useHotelStore";
import { HotelCard } from "./HotelCard";

export const HotelList = () => {
  const { hotels, fetchHotels, isLoading, error } = useHotelStore();

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  if (isLoading && hotels.length === 0) {
    return <p>Cargando hoteles...</p>;
  }

  if (error) return <p>Error: {error}</p>;

  return (
    <section>
      <div className="grid-list">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
      {hotels.length === 0 && (
        <div>
          <p>No hay hoteles disponibles</p>
        </div>
      )}
    </section>
  );
};
