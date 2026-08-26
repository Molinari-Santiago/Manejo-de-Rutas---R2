import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { FormEvent } from "react";
import type { Tarea } from "../types/Tarea";

interface CrearTareaProps {
  agregarTarea: (
    tarea: Omit<Tarea, "id" | "fechaCreacion">
  ) => void;
}

// Página que contiene el formulario para crear una nueva tarea.
function CrearTarea({ agregarTarea }: CrearTareaProps) {
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [completa, setCompleta] = useState(false);
  const [error, setError] = useState("");

  // Valida el formulario y envía los datos de la nueva tarea.
  const manejarEnvio = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();

    if (!titulo.trim() || !descripcion.trim()) {
      setError("Completá el título y la descripción antes de guardar.");
      return;
    }

    agregarTarea({
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      completa,
    });

    // Después de crear la tarea, vuelve al inicio sin recargar la página.
    navigate("/");
  };

  return (
    <main className="container-fluid px-3 px-md-5 py-5">
      <div className="formulario-card card shadow-sm mx-auto">
        <div className="card-body p-4 p-md-5">
          <p className="text-primary fw-semibold mb-2">Nueva tarea</p>
          <h1 className="fw-bold mb-2">Crear una tarea</h1>

          <p className="text-secondary mb-4">
            Ingresá los datos solicitados y guardá la nueva actividad.
          </p>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={manejarEnvio}>
            <div className="mb-4">
              <label className="form-label fw-semibold" htmlFor="titulo">
                Título
              </label>

              <input
                id="titulo"
                type="text"
                className="form-control form-control-lg"
                placeholder="Ej: Estudiar React Router"
                value={titulo}
                onChange={(evento) => {
                  setTitulo(evento.target.value);
                  setError("");
                }}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold" htmlFor="descripcion">
                Descripción
              </label>

              <textarea
                id="descripcion"
                className="form-control"
                rows={6}
                placeholder="Escribí la descripción completa de la tarea..."
                value={descripcion}
                onChange={(evento) => {
                  setDescripcion(evento.target.value);
                  setError("");
                }}
              />
            </div>

            <div className="estado-selector mb-4">
              <div>
                <strong>Estado de la tarea</strong>
                <p className="text-secondary small mb-0">
                  Podés crearla como completa o incompleta.
                </p>
              </div>

              <div className="form-check form-switch">
                <input
                  id="completa"
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={completa}
                  onChange={(evento) => setCompleta(evento.target.checked)}
                />

                <label className="form-check-label" htmlFor="completa">
                  {completa ? "Completa" : "Incompleta"}
                </label>
              </div>
            </div>

            <div className="d-flex flex-column flex-sm-row gap-2">
              <button className="btn btn-primary btn-lg" type="submit">
                Guardar tarea
              </button>

              <button
                className="btn btn-outline-secondary btn-lg"
                type="button"
                onClick={() => navigate("/")}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default CrearTarea;
