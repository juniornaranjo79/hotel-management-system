import { useNavigate } from "react-router";
import { HotelList } from "../components/HotelList.tsx";

export const AdminDashboard = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="header">
        <h1>Hoteles registrados</h1>
        <button onClick={() => navigate("/admin/new")}>Crear hotel</button>
      </div>
      <HotelList />
    </div>
  );
};
