import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

// Barra de navegación principal de la aplicación.
function Navbar() {
  const { tema, cambiarTema } = useTheme();

  // Obtiene la fecha actual en formato día/mes/año.
  const fechaActual = new Date().toLocaleDateString(
    "es-AR"
  );

  return (
    <nav className="navbar navbar-estanga shadow-sm">
      <div className="container-fluid px-3 px-md-5">
        <Link className="navbar-brand fw-bold" to="/">
          Manejo de Rutas - R2
        </Link>

        <div className="navbar-info">
          <span className="fecha-actual">
            {fechaActual}
          </span>

          <Link
            className="btn btn-outline-primary"
            to="/"
          >
            Inicio
          </Link>

          <Link
            className="btn btn-primary"
            to="/crear"
          >
            Nueva tarea
          </Link>

          {/* Evento click para cambiar entre día y noche. */}
          <button
            className="btn btn-tema"
            type="button"
            onClick={cambiarTema}
          >
            {tema === "light" ? "🌙 Noche" : "☀️ Día"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;