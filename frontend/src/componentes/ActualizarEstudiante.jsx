import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../ActualizarEstudiante.css";
import API from "../lib/axiosLocal";

const ActualizarEstudiante = () => {
  const { id } = useParams();
  const irA = useNavigate();
  const queryClient = useQueryClient();

  const [carne, setCarne] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [idCarrera, setIdCarrera] = useState("");
  const [idFacultad, setIdFacultad] = useState("");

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

  const mutation = useMutation({
    mutationFn: (estudiante) => API.put(`/estudiantes/${id}`, estudiante),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["estudiantes"] });
      alert("Estudiante actualizado");
      irA("/estudiantes");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({
      carne: Number(carne),
      nombre,
      apellido,
      correo,
      telefono,
      idCarrera: Number(idCarrera),
      idFacultad: Number(idFacultad),
    });
  };

  return (
    <section className="seccion-actualizar">
      <h2>Actualizar Estudiante</h2>
      <form onSubmit={handleSubmit} className="formulario-actualizar">
        <div className="form-grupo">
          <label htmlFor="carne">Número de carne</label>
          <input
            id="carne"
            type="text"
            value={carne}
            onChange={(e) => setCarne(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <label htmlFor="apellido">Apellido</label>
          <input
            id="apellido"
            type="text"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <label htmlFor="correo">Correo</label>
          <input
            id="correo"
            type="text"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            type="text"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>
        <div className="form-grupo">
          <label htmlFor="carrera">Facultad</label>
          <select
            id="carrera"
            value={idCarrera}
            onChange={(e) => setIdCarrera(e.target.value)}
          >
            <option value="">Seleccione su facultad</option>
            {carreras?.carreras?.map((carrera) => (
              <option key={carrera.idCarrera} value={carrera.idCarrera}>
                {carrera.nombreCarrera}
              </option>
            ))}
          </select>
        </div>
        <div className="form-grupo">
          <label htmlFor="facultad">Carrera</label>
          <select
            id="facultad"
            value={idFacultad}
            onChange={(e) => setIdFacultad(e.target.value)}
          >
            <option value="">Seleccione su carrera</option>
            {facultades?.facultades?.map((facultad) => (
              <option key={facultad.idFacultad} value={facultad.idFacultad}>
                {facultad.nombreFacultad}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-actualizar">
          Actualizar Estudiante
        </button>
        <button className="btn-regresar" onClick={(e) => irA("/estudiantes")}>
          Regresar al inicio
        </button>
      </form>
    </section>
  );
};

export default ActualizarEstudiante;
