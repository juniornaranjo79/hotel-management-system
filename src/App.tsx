import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { AdminDashboard } from "./features/admin/pages/AdminDashboard.tsx";
import { CreateHotelPage } from "./features/admin//pages/CreateHotelPage.tsx";
import { EditHotelPage } from "./features/admin/pages/EditHotelPage.tsx";
import { CreateRoomPage } from "./features/admin/pages/CreateRoomPage.tsx";
import { HotelRoomsPage } from "./features/admin//pages/HotelRoomsPage.tsx";
import { EditRoomPage } from "./features/admin/pages/EditRoomPage.tsx";
import { SearchPage } from "./features/search/pages/SearchPage.tsx";
import { HotelDetailPage } from "./features/search/pages/HotelDetailPage.tsx";
import { BookingPage } from "./features/booking/pages/BookingPage.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/new" element={<CreateHotelPage />} />
        <Route path="/admin/edit/:id" element={<EditHotelPage />} />
        <Route
          path="/admin/hotels/:hotelId/rooms"
          element={<HotelRoomsPage />}
        />
        <Route
          path="/admin/hotels/:hotelId/rooms/new"
          element={<CreateRoomPage />}
        />
        <Route
          path="/admin/hotels/:hotelId/rooms/edit/:roomId"
          element={<EditRoomPage />}
        />
        <Route path="/hotel/:id" element={<HotelDetailPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/booking/:hotelId/:roomId" element={<BookingPage />} />
        <Route path="*" element={<Navigate to="/admin" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
