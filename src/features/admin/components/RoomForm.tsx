import { type UseFormReturn } from "react-hook-form";
import { type RoomFormData } from "../schema/schemaRoom";

interface RoomFormProps {
  form: UseFormReturn<RoomFormData>;
  onSubmit: (event?: React.BaseSyntheticEvent) => Promise<void>;
  isLoading: boolean;
  onCancel: () => void;
}

export const RoomForm = ({
  form,
  onSubmit,
  isLoading,
  onCancel,
}: RoomFormProps) => {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <form onSubmit={onSubmit}>
      <select {...register("type")}>
        <option value="Sencilla">Sencilla</option>
        <option value="Doble">Doble</option>
        <option value="Suite">Suite</option>
      </select>
      {errors.type && <span className="error">{errors.type.message}</span>}
      <input
        type="number"
        {...register("basePrice", { valueAsNumber: true })}
      />
      {errors.basePrice && (
        <span className="error">{errors.basePrice.message}</span>
      )}
      <input type="number" {...register("tax", { valueAsNumber: true })} />
      {errors.tax && <span className="error">{errors.tax.message}</span>}
      <input {...register("location")} placeholder="Ej: Piso 5, Vista al mar" />
      {errors.location && (
        <span className="error">{errors.location.message}</span>
      )}
      <input type="checkbox" {...register("isActive")} />
      <div>
        <button type="button" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" disabled={isLoading}>
          {" "}
          {isLoading ? "Guardando..." : "Guardar"}{" "}
        </button>
      </div>
    </form>
  );
};
