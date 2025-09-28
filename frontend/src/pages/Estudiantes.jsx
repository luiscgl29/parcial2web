import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../lib/axiosLocal.js";
import "../Estudiantes.css";
import { useNavigate } from "react-router-dom";

const Estudiantes = () => {
  const irA = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["estudiantes"],
    queryFn: async () => {
      const res = await API.get("/Estudiantes");
      return res.data;
    },
  });

  const { mutate: eliminarEstudiante } = useMutation({
    mutationFn: async (id) => {
      await API.delete(`/estudiantes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["estudiantes"]);
      alert("Estudiante eliminado con exito");
    },
  });

  if (isLoading) return <h1>Cargando...</h1>;

  return (
    <section className="seccion-estudiantes">
      <h1>Estudiantes Inscritos</h1>
      <button className="btn-inscribir" onClick={() => irA("/crearEstudiante")}>
        Inscribir Estudiante
      </button>

      <table className="tabla-principal">
        <thead className="tabla-cabecera">
          <tr>
            <th>Carne</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Carrera</th>
            <th>Facultad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody className="tabla-cuerpo">
          {data?.estudiantes?.map((estudiante) => (
            <tr key={estudiante.idEstudiante} className="fila-estudiante">
              <td>{estudiante.carne}</td>
              <td>{estudiante.nombre}</td>
              <td>{estudiante.apellido}</td>
              <td>{estudiante.correo}</td>
              <td>{estudiante.telefono}</td>
              <td>{estudiante.facultad.nombreFacultad}</td>
              <td>{estudiante.carrera.nombreCarrera}</td>
              <td className="acciones">
                <button
                  className="btn-editar"
                  onClick={() =>
                    irA(`/actualizarEstudiantes/${estudiante.idEstudiante}`)
                  }
                >
                  Editar
                </button>
                <button
                  className="btn-eliminar"
                  onClick={() => eliminarEstudiante(estudiante.idEstudiante)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default Estudiantes;
