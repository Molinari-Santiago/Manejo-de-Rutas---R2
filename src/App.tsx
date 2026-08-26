import { useState } from "react";
import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import DetalleTarea from "./pages/DetalleTarea";
import CrearTarea from "./pages/CrearTarea";

import { tareasIniciales } from "./data/tareas";
import type { Tarea } from "./types/Tarea";

// Componente principal que administra todas las tareas.
function App() {
  const [tareas, setTareas] =
    useState<Tarea[]>(tareasIniciales);

  // Agrega una nueva tarea al listado.
  const agregarTarea = (
    datosTarea: Omit<Tarea, "id" | "fechaCreacion">
  ) => {
    const nuevaTarea: Tarea = {
      id: Date.now(),

      // Guarda la fecha en formato día/mes/año.
      fechaCreacion:
        new Date().toLocaleDateString("es-AR"),

      ...datosTarea,
    };

    setTareas((tareasActuales) => [
      ...tareasActuales,
      nuevaTarea,
    ]);
  };

  // Cambia una tarea entre completa e incompleta.
  const cambiarEstadoTarea = (id: number) => {
    setTareas((tareasActuales) =>
      tareasActuales.map((tarea) =>
        tarea.id === id
          ? {
              ...tarea,
              completa: !tarea.completa,
            }
          : tarea
      )
    );
  };

  // Elimina una tarea utilizando su ID.
  const eliminarTarea = (id: number) => {
    setTareas((tareasActuales) =>
      tareasActuales.filter(
        (tarea) => tarea.id !== id
      )
    );
  };

  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Inicio
              tareas={tareas}
              cambiarEstadoTarea={cambiarEstadoTarea}
              eliminarTarea={eliminarTarea}
            />
          }
        />

        <Route
          path="/tarea/:id"
          element={
            <DetalleTarea tareas={tareas} />
          }
        />

        <Route
          path="/crear"
          element={
            <CrearTarea
              agregarTarea={agregarTarea}
            />
          }
        />

        <Route
          path="*"
          element={
            <main className="pagina-error">
              <div className="error-card">
                <h1>Página no encontrada</h1>

                <p>
                  La ruta ingresada no existe.
                </p>
              </div>
            </main>
          }
        />
      </Routes>
    </div>
  );
}

export default App;  