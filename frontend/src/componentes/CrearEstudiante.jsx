import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import "../CrearEstudiante.css";
import API from "../lib/axiosLocal";
import { useNavigate } from "react-router-dom";

const CrearEstudiante = () => {
  const irA = useNavigate();
  const [carne, setCarne] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [idCarrera, setIdCarrera] = useState("");
  const [idFacultad, setIdFacultad] = useState("");

  useEffect(() => {
    document.title = "Crear Estudiante";
  }, []);

  const { data: facultades } = useQuery({
    queryKey: ["facultades"],
    queryFn: async () => {
      const respuesta = await API.get("/estudiantes/facultades");
      return respuesta.data;
    },
  });

  const { data: carreras } = useQuery({
    queryKey: ["carreras"],
    queryFn: async () => {
      const respuesta = await API.get("/estudiantes/carreras");
      return respuesta.data;
    },
  });

  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: async (estudiantes) => {
      try {
        const respuesta = await API.post("/estudiantes", estudiantes);
      } catch (e) {
        throw new Error(e.response.data.mensaje);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["estudiantes"],
      });
      alert("Estudiante creado con exito");
    },
    onError: (error) => {
      alert(error.message);
    },
  });

  return (
    <section className="seccion-crear">
      <h2>Crear Estudiante</h2>
      <form className="formulario-crear">
        <div className="form-grupo">
          <input
            type="text"
            placeholder="Numero carne"
            value={carne}
            onChange={(e) => setCarne(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <input
            type="text"
            placeholder="Nombre Estudiante"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <input
            type="text"
            placeholder="Apellido Estudiante"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <input
            type="text"
            placeholder="correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <input
            type="text"
            placeholder="telefono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <select
            value={idCarrera}
            onChange={(e) => setIdCarrera(e.target.value)}
          >
            <option value="">Seleccione su carrera</option>
            {facultades?.facultades?.map((facultad) => (
              <option key={facultad.idFacultad} value={facultad.idFacultad}>
                {facultad.nombreFacultad}
              </option>
            ))}
          </select>
        </div>
        <div className="form-grupo">
          <select
            value={idFacultad}
            onChange={(e) => setIdFacultad(e.target.value)}
          >
            <option value="">Seleccione su facultad</option>
            {carreras?.carreras?.map((carrera) => (
              <option key={carrera.idCarrera} value={carrera.idCarrera}>
                {carrera.nombreCarrera}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="btn-crear"
          onClick={(e) => {
            e.preventDefault();
            const estudiantes = {
              carne,
              nombre,
              apellido,
              correo,
              telefono,
              idCarrera,
              idFacultad,
            };
            mutate(estudiantes);
          }}
        >
          Crear Estudiante
        </button>
        <button className="btn-regresar" onClick={(e) => irA("/estudiantes")}>
          Regresar al inicio
        </button>
      </form>
    </section>
  );
};

export default CrearEstudiante;
