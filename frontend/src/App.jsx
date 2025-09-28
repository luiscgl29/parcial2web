import Inicio from "./pages/Inicio.jsx";
import Estudiantes from "./pages/Estudiantes.jsx";
import CrearEstudiante from "./componentes/CrearEstudiante.jsx";
import ActualizarEstudiante from "./componentes/ActualizarEstudiante.jsx";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />}></Route>
      <Route path="/estudiantes" element={<Estudiantes />}></Route>
      <Route path="/crearEstudiante" element={<CrearEstudiante />}></Route>
      <Route
        path="/actualizarEstudiantes/:id"
        element={<ActualizarEstudiante />}
      ></Route>
    </Routes>
  );
}

export default App;
