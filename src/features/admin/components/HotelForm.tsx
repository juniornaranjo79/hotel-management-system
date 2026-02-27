import type { UseFormReturn } from "react-hook-form";
import type { HotelFormData } from "../schema/hotelSchema";

interface HotelFormProps {
  form: UseFormReturn<HotelFormData>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isLoading: boolean;
  onCancel?: () => void;
  submitLabel: string;
}

export default function HotelForm({
  form,
  onSubmit,
  isLoading,
  onCancel,
  submitLabel,
}: HotelFormProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="card">
      <form onSubmit={onSubmit}>
        <div className="items">
          <input {...register("name")} placeholder="Nombre de hotel" />
          {errors.name && <span className="error">{errors.name.message}</span>}
        </div>
        <div className="items">
          <input {...register("country")} placeholder="País del hotel" />
          {errors.country && (
            <span className="error">{errors.country.message}</span>
          )}
        </div>
        <div className="items">
          <input {...register("city")} placeholder="Ciudad del hotel" />
          {errors.city && <span className="error">{errors.city.message}</span>}
        </div>
        <div className="items">
          <textarea
            rows={4}
            {...register("description")}
            placeholder="Descripción"
          ></textarea>
          {errors.description && (
            <span className="error">{errors.description.message}</span>
          )}
        </div>
        <div>
          <button type="button" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Guardando..." : submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}
