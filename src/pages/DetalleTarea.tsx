import { Link, useParams } from "react-router-dom";
import type { Tarea } from "../types/Tarea";

interface DetalleTareaProps {
  tareas: Tarea[];
}

// Página que muestra toda la información de una tarea.
function DetalleTarea({ tareas }: DetalleTareaProps) {
  const { id } = useParams<{ id: string }>();

  // Busca la tarea usando el ID recibido desde la URL.
  const tarea = tareas.find(
    (tareaActual) => tareaActual.id === Number(id)
  );

  // Se muestra este mensaje cuando el ID de la URL no corresponde a una tarea.
  if (!tarea) {
    return (
      <main className="container-fluid px-3 px-md-5 py-5">
        <div className="detalle-card card shadow-sm mx-auto">
          <div className="card-body p-4 p-md-5 text-center">
            <h1 className="fw-bold">Tarea no encontrada</h1>
            <p className="text-secondary">
              La tarea solicitada no existe o fue eliminada.
            </p>

            <Link className="btn btn-primary" to="/">
              Volver al inicio
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container-fluid px-3 px-md-5 py-5">
      <div className="detalle-card card shadow-sm mx-auto">
        <div className="card-body p-4 p-md-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-3">
            <div>
              <p className="text-primary fw-semibold mb-2">Detalle de tarea</p>
              <h1 className="fw-bold mb-0">{tarea.titulo}</h1>
            </div>

            <span
              className={`badge estado-badge ${
                tarea.completa ? "text-bg-success" : "text-bg-warning"
              }`}
            >
              {tarea.completa ? "Completa" : "Incompleta"}
            </span>
          </div>

          <hr className="my-4" />

          <h2 className="h5 fw-bold">Descripción</h2>
          <p className="text-secondary detalle-descripcion">
            {tarea.descripcion}
          </p>

          <h2 className="h5 fw-bold mt-4">Fecha de creación</h2>
          <p>{tarea.fechaCreacion}</p>

          <div className="d-flex flex-wrap gap-2 mt-4">
            <Link className="btn btn-outline-primary" to="/">
              ← Volver al inicio
            </Link>

            <Link className="btn btn-primary" to="/crear">
              Crear otra tarea
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default DetalleTarea;
