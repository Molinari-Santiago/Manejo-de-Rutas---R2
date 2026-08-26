import { Link } from "react-router-dom";
import TareaCard from "../components/TareaCard";
import type { Tarea } from "../types/Tarea";

interface InicioProps {
  tareas: Tarea[];
  cambiarEstadoTarea: (id: number) => void;
  eliminarTarea: (id: number) => void;
}

// Página principal que muestra todas las tareas.
function Inicio({
  tareas,
  cambiarEstadoTarea,
  eliminarTarea,
}: InicioProps) {
  // Calcula la cantidad de tareas completas.
  const completas = tareas.filter(
    (tarea) => tarea.completa
  ).length;

  // Calcula la cantidad de tareas incompletas.
  const incompletas =
    tareas.length - completas;

  return (
    <main className="inicio">
      {/* Encabezado principal. */}
      <section className="hero-panel">
        <div className="hero-contenido">
          <span className="hero-label">
            Trabajo práctico de React
          </span>

          <h1>Lista de tareas</h1>

          <p>
            Navegación SPA utilizando React Router,
            componentes y estado de React.
          </p>
        </div>

        <Link
          className="btn btn-primary btn-lg"
          to="/crear"
        >
          + Crear nueva tarea
        </Link>
      </section>

      {/* Estadísticas de las tareas. */}
      <section className="estadisticas">
        <article className="estadistica-card">
          <div>
            <span>Total de tareas</span>
            <small>
              Todas las actividades
            </small>
          </div>

          <strong>{tareas.length}</strong>
        </article>

        <article className="estadistica-card">
          <div>
            <span>Completas</span>
            <small>
              Actividades terminadas
            </small>
          </div>

          <strong>{completas}</strong>
        </article>

        <article className="estadistica-card">
          <div>
            <span>Incompletas</span>
            <small>
              Actividades pendientes
            </small>
          </div>

          <strong>{incompletas}</strong>
        </article>
      </section>

      {/* Listado de tareas. */}
      <section className="seccion-tareas">
        <div className="titulo-tareas">
          <div>
            <h2>Mis tareas</h2>

            <p>
              Hacé doble click sobre una tarjeta para
              cambiar su estado.
            </p>
          </div>

          <span className="cantidad-tareas">
            {tareas.length}{" "}
            {tareas.length === 1
              ? "tarea"
              : "tareas"}
          </span>
        </div>

        {tareas.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              ✓
            </div>

            <h3>No hay tareas</h3>

            <p>
              Creá una nueva tarea para comenzar.
            </p>

            <Link
              className="btn btn-primary"
              to="/crear"
            >
              Crear primera tarea
            </Link>
          </div>
        ) : (
          <div className="tareas-grid">
            {tareas.map((tarea) => (
              <TareaCard
                key={tarea.id}
                tarea={tarea}
                cambiarEstadoTarea={
                  cambiarEstadoTarea
                }
                eliminarTarea={eliminarTarea}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Inicio;