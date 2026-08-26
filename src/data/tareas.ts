import type { Tarea } from "../types/Tarea";

// Datos iniciales utilizados al cargar la aplicación.
export const tareasIniciales: Tarea[] = [
  {
    id: 1,
    titulo: "Estudiar React Router",
    descripcion: "Repasar rutas, enlaces y parámetros dinámicos en React Router.",
    fechaCreacion: "24/08/2026",
    completa: false,
  },
  {
    id: 2,
    titulo: "Terminar trabajo práctico",
    descripcion: "Completar la aplicación de lista de tareas y revisar su diseño responsive.",
    fechaCreacion: "24/08/2026",
    completa: true,
  },
  {
    id: 3,
    titulo: "Preparar explicación",
    descripcion: "Repasar cómo funcionan BrowserRouter, Routes, Route, Link y useParams.",
    fechaCreacion: "25/08/2026",
    completa: false,
  },
];
