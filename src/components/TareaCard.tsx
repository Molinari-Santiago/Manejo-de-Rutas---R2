import { useState } from "react";
import { Link } from "react-router-dom";
import type { Tarea } from "../types/Tarea";

interface TareaCardProps {
  tarea: Tarea;
  cambiarEstadoTarea: (id: number) => void;
  eliminarTarea: (id: number) => void;
}

// Tarjeta encargada de mostrar una tarea.
function TareaCard({
  tarea,
  cambiarEstadoTarea,
  eliminarTarea,
}: TareaCardProps) {
  // Controla si debe aparecer la confirmación.
  const [confirmandoEliminar, setConfirmandoEliminar] =
    useState(false);

  const descripcionCorta =
    tarea.descripcion.length > 100
      ? `${tarea.descripcion.substring(0, 100)}...`
      : tarea.descripcion;

  // Cambia el estado mediante doble click.
  const manejarDobleClick = () => {
    cambiarEstadoTarea(tarea.id);
  };

  // Muestra la confirmación de eliminación.
  const solicitarEliminacion = () => {
    setConfirmandoEliminar(true);
  };

  // Cancela la eliminación.
  const cancelarEliminacion = () => {
    setConfirmandoEliminar(false);
  };

  // Elimina definitivamente la tarea.
  const confirmarEliminacion = () => {
    eliminarTarea(tarea.id);
  };

  return (
    <article
      className="tarea-card"
      onDoubleClick={manejarDobleClick}
      title="Doble click para cambiar el estado"
    >
      <div className="tarea-contenido">
        <div className="tarea-header">
          <h3>{tarea.titulo}</h3>

          <span
            className={`estado ${
              tarea.completa
                ? "estado-completa"
                : "estado-incompleta"
            }`}
          >
            {tarea.completa
              ? "Completa"
              : "Incompleta"}
          </span>
        </div>

        <p className="tarea-descripcion">
          {descripcionCorta}
        </p>

        <div className="tarea-fecha">
          <span>Fecha de creación</span>

          <strong>
            {tarea.fechaCreacion}
          </strong>
        </div>
      </div>

      {/* Botones normales de la tarjeta. */}
      {!confirmandoEliminar && (
        <div
          className="tarea-acciones"
          onDoubleClick={(evento) =>
            evento.stopPropagation()
          }
        >
          <Link
            className="btn btn-primary"
            to={`/tarea/${tarea.id}`}
          >
            Ver detalle
          </Link>

          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={solicitarEliminacion}
          >
            Eliminar
          </button>
        </div>
      )}

      {/* Confirmación estética personalizada. */}
      {confirmandoEliminar && (
        <div
          className="confirmacion-eliminar"
          onDoubleClick={(evento) =>
            evento.stopPropagation()
          }
        >
          <p>
            ¿Querés eliminar esta tarea?
          </p>

          <div className="confirmacion-botones">
            <button
              type="button"
              className="btn btn-danger"
              onClick={confirmarEliminacion}
            >
              Sí, eliminar
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={cancelarEliminacion}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

export default TareaCard;