import "../Inicio.css";
import { useNavigate } from "react-router-dom";

const MenuEstudiantes = () => {
  const irA = useNavigate();

  return (
    <section className="menu-estudiantes">
      <h1>CRUD Estudiantes</h1>
      <div className="botones-menu">
        <button className="btn-menu" onClick={() => irA("/crearEstudiante")}>
          Inscribir Estudiante
        </button>
        <button className="btn-menu" onClick={() => irA("/estudiantes")}>
          Ver Estudiantes
        </button>
      </div>
    </section>
  );
};

export default MenuEstudiantes;
