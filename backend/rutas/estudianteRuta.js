import express from "express";
import {
  listarEstudiantes,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante,
  obtenerCarreras,
  obtenerFacultades,
} from "../controlador/estudianteControlador.js";

const router = express.Router();

router.get("/", listarEstudiantes);
router.post("/", crearEstudiante);
router.put("/:id", actualizarEstudiante);
router.delete("/:id", eliminarEstudiante);

router.route("/facultades").get(obtenerFacultades);
router.route("/carreras").get(obtenerCarreras);

export default router;
