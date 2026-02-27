# Hotel & Booking Management System

Este proyecto es una aplicación de gestión hotelera de alto rendimiento dividida en dos módulos principales: **Administración** (gestión de oferta) y **Viajero** (consumo de oferta y reservas). Construido bajo principios de código limpio, tipado estricto y separación de responsabilidades.

---

## 🛠️ Stack Tecnológico

| Herramienta      | Propósito        | Razón de elección                                                            |
| :--------------- | :--------------- | :--------------------------------------------------------------------------- |
| **React + TS**   | Core UI          | Tipado estricto para reducir bugs en tiempo de ejecución.                    |
| **Zustand**      | State Management | Alternativa ligera a Redux, ideal para manejar mocks con mínimo boilerplate. |
| **R. Hook Form** | Form Management  | Optimización de re-renders mediante el uso de "uncontrolled components".     |
| **Zod**          | Validation       | Validación de esquemas en tiempo real y sincronización con tipos de TS.      |
| **React Router** | Routing          | Enrutamiento dinámico y jerárquico (Sub-resource routing).                   |

---

## 🏗️ Decisiones Técnicas (Arquitectura)

1. **Screaming Architecture (Feature-Based)**
   En lugar de agrupar por "botones" o "inputs", el proyecto se organiza por funcionalidades (**admin, search, booking**). Esto permite que el equipo escale de forma paralela sin colisiones de código.

2. **Patrón Presenter/Container (Custom Hooks)**
   Toda la lógica de negocio (validaciones, llamadas a API, transformaciones) se extrajo a Custom Hooks (`useCreateHotel`, `useProcessBooking`, etc.).
   - **Ventaja:** Los componentes visuales son "tontos" (_Dumb Components_), facilitando el mantenimiento y las pruebas unitarias.

3. **Normalización de Datos y UX**
   Para la búsqueda, implementamos una lógica de **Normalización de Texto (NFD)**. Esto garantiza que si un usuario busca "bogota", encuentre resultados para "Bogotá", mejorando drásticamente la conversión en el módulo del viajero.

---

## 🚀 Escalabilidad

Este sistema fue diseñado pensando en el crecimiento. Así es como escalaríamos a una aplicación de producción real:

### A nivel de Frontend

- **Virtualización de Listas:** Al llegar a >1000 hoteles, implementaríamos `react-window` para renderizar solo lo que el usuario ve.
- **Code Splitting:** Uso de `React.lazy` para cargar los módulos de Admin y Traveler por separado, reduciendo el peso del bundle inicial.

### A nivel de Backend (Migración de Mock a Real)

- **Estructura Relacional:** El diseño actual de sub-recursos (`Hotel -> Rooms -> Bookings`) está listo para mapearse 1:1 con una base de datos relacional como **PostgreSQL**.
- **Optimistic UI:** Gracias a Zustand, podemos implementar actualizaciones optimistas para una sensación de velocidad instantánea.

### Lógica de Negocio

- **Multi-huésped Dinámico:** La implementación de `useFieldArray` permite que el sistema soporte reservas grupales complejas desde el día uno.

---

## 🛠️ Instalación y Configuración

1. **Clonar:** `git clone ...`
2. **Instalar dependencias:** `npm install`
3. **Ejecutar:** `npm run dev`

> **Mock Data:** El sistema se auto-hidrata desde un `initialHotels.json` y persiste los cambios en `localStorage` bajo la llave `mock_hotels_db`.
>
> **Nota Senior:** Se incluyeron defensas contra errores de tipos en parámetros de URL convirtiendo siempre los IDs a String para evitar discrepancias entre los datos del JSON y el enrutador.
>
> **Nota de visualización:** para ver los modulos en este caso los perfiles como tal y sus respectivos flujos debe ser ejemplo para viajero es http://localhost:5173/search y para el modulo de admin es http://localhost:5173/admin .
