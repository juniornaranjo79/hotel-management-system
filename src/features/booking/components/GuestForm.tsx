import { useProcessBooking } from "../hooks/useProcessBooking";

interface GuestFormProps {
  hotelId: string;
  roomId: string;
  onCancel: () => void;
}

export const GuestForm = ({ hotelId, roomId, onCancel }: GuestFormProps) => {
  const {
    form: { register },
    fields,
    append,
    remove,
    onSubmit,
    isSubmitting,
    errors,
  } = useProcessBooking({ hotelId, roomId });

  return (
    <form onSubmit={onSubmit}>
      {fields.map((field, index) => (
        <fieldset
          key={field.id}
          style={{
            marginBottom: "30px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <legend style={{ fontWeight: "bold", padding: "0 10px" }}>
            Huésped #{index + 1}
          </legend>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
            }}
          >
            <div>
              <label>Nombre Completo</label>
              <input
                {...register(`guests.${index}.fullName`)}
                style={{ width: "100%", padding: "8px" }}
              />
              <p style={{ color: "red", fontSize: "12px" }}>
                {errors.guests?.[index]?.fullName?.message}
              </p>
            </div>
            <div>
              <label>Email</label>
              <input
                type="email"
                {...register(`guests.${index}.email`)}
                style={{ width: "100%", padding: "8px" }}
              />
              <p style={{ color: "red", fontSize: "12px" }}>
                {errors.guests?.[index]?.email?.message}
              </p>
            </div>
            <div>
              <label>Documento</label>
              <div style={{ display: "flex", gap: "5px" }}>
                <select
                  {...register(`guests.${index}.docType`)}
                  style={{ padding: "8px" }}
                >
                  <option value="CC">CC</option>
                  <option value="CE">CE</option>
                  <option value="Pasaporte">Pasaporte</option>
                </select>
                <input
                  {...register(`guests.${index}.docNumber`)}
                  style={{ flex: 1, padding: "8px" }}
                />
              </div>
              <p style={{ color: "red", fontSize: "12px" }}>
                {errors.guests?.[index]?.docNumber?.message}
              </p>
            </div>
            <div>
              <label>Teléfono de contacto</label>
              <input
                {...register(`guests.${index}.phone`)}
                style={{ width: "100%", padding: "8px" }}
              />
              <p style={{ color: "red", fontSize: "12px" }}>
                {errors.guests?.[index]?.phone?.message}
              </p>
            </div>
            <div>
              <label>Género</label>
              <select
                {...register(`guests.${index}.gender`)}
                style={{ width: "100%", padding: "8px" }}
              >
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
                <option value="Otro">Otro</option>
              </select>
            </div>
            <div>
              <label>Fecha de Nacimiento</label>
              <input
                type="date"
                {...register(`guests.${index}.birthDate`)}
                style={{ width: "100%", padding: "8px" }}
              />
              <p style={{ color: "red", fontSize: "12px" }}>
                {errors.guests?.[index]?.birthDate?.message}
              </p>
            </div>
          </div>
          {fields.length > 1 && (
            <button
              type="button"
              onClick={() => remove(index)}
              style={{ marginTop: "10px", color: "red", cursor: "pointer" }}
            >
              Eliminar este huésped
            </button>
          )}
        </fieldset>
      ))}
      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <button
          type="button"
          onClick={() =>
            append({
              fullName: "",
              email: "",
              phone: "",
              birthDate: "",
              docType: "CC",
              docNumber: "",
              gender: "Masculino",
            })
          }
          style={{ cursor: "pointer", padding: "10px" }}
        >
          + Agregar otro huésped
        </button>

        <button
          type="button"
          onClick={onCancel}
          style={{ marginLeft: "auto", cursor: "pointer", padding: "10px" }}
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            backgroundColor: "#28a745",
            color: "white",
            padding: "10px 30px",
            fontWeight: "bold",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            border: "none",
            borderRadius: "4px",
          }}
        >
          {isSubmitting ? "Procesando..." : "Confirmar Reserva"}
        </button>
      </div>
    </form>
  );
};
