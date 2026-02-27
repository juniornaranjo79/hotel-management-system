import { useState, useMemo, useEffect } from "react";
import { useHotelStore } from "../../../store/useHotelStore";

export const useSearchHotels = () => {
  const { hotels, fetchHotels } = useHotelStore();

  const [filters, setFilters] = useState({
    city: "",
    checkIn: "",
    checkOut: "",
  });

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  const normalizeText = (text: string) => {
    return text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  };

  const filteredHotels = useMemo(() => {
    if (!filters.city || !filters.checkIn) {
      return [];
    }

    const searchCity = normalizeText(filters.city);

    return hotels.filter((hotel) => {
      const hotelCity = normalizeText(hotel.city);

      const matchCity = hotelCity.includes(searchCity);
      const hasActiveRooms =
        hotel.rooms && hotel.rooms.some((room) => room.isActive);
      const isHotelActive = hotel.isActive;

      return matchCity && hasActiveRooms && isHotelActive;
    });
  }, [hotels, filters]);

  const updateFilter = (key: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return {
    filters,
    updateFilter,
    filteredHotels,
    isValidSearch: !!(filters.city && filters.checkIn),
  };
};
