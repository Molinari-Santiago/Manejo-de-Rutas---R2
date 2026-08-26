import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// Define los dos temas disponibles.
type Tema = "light" | "dark";

interface ThemeContextType {
  tema: Tema;
  cambiarTema: () => void;
}

interface ThemeProviderProps {
  children: ReactNode;
}

// Contexto utilizado para compartir el modo día/noche.
const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

// Proveedor del tema para toda la aplicación.
export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const [tema, setTema] = useState<Tema>("light");

  // Cambia entre modo claro y oscuro.
  const cambiarTema = () => {
    setTema((temaActual) =>
      temaActual === "light" ? "dark" : "light"
    );
  };

  // Actualiza el atributo utilizado por CSS.
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      tema
    );
  }, [tema]);

  return (
    <ThemeContext.Provider
      value={{
        tema,
        cambiarTema,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// Hook personalizado para utilizar el contexto.
export function useTheme() {
  const contexto = useContext(ThemeContext);

  if (!contexto) {
    throw new Error(
      "useTheme debe utilizarse dentro de ThemeProvider"
    );
  }

  return contexto;
}