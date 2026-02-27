import { useNavigate } from "react-router";
import { useHotelStore } from "../../../store/useHotelStore";
import type { Hotel } from "../../../types/hotel";

interface CardProps {
  hotel: Hotel;
}

export const HotelCard = ({ hotel }: CardProps) => {
  const navigate = useNavigate();
  const { toggleHotelStatus, isLoading } = useHotelStore();
  console.log(isLoading);

  const handleToggleStatus = () => {
    toggleHotelStatus(hotel.id, !hotel.isActive);
  };

  return (
    <article className="card">
      <div>
        <h3>{hotel.name}</h3>
        <button disabled={isLoading} onClick={handleToggleStatus}>
          {hotel.isActive ? "Activo" : "Inactivo"}
        </button>
      </div>
      <p>
        {hotel.country} | {hotel.city}{" "}
      </p>
      <p> {hotel.description} </p>
      <div className="bar-btn">
        <button onClick={() => navigate(`/admin/edit/${hotel.id}`)}>
          Editar
        </button>
        <button
          type="button"
          onClick={() => navigate(`/admin/hotels/${hotel.id}/rooms`)}
        >
          Habitaciones
        </button>
      </div>
    </article>
  );
};
