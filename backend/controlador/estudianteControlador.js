import { PrismaClient, Prisma } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

export const crearEstudiante = async (req, res) => {
  try {
    const {
      idEstudiante,
      carne,
      nombre,
      apellido,
      correo,
      telefono,
      idCarrera,
      idFacultad,
    } = req.body;

    const estudiante = await prisma.estudiante.create({
      data: {
        idEstudiante,
        carne: Number(carne),
        nombre,
        apellido,
        correo,
        telefono,
        idCarrera: Number(idCarrera),
        idFacultad: Number(idFacultad),
      },
    });
    res.status(200).json({ Estudiante: estudiante });
  } catch (error) {
    console.log(error);
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return res.status(400).json({ mensaje: "Ese carne ya existe" });
      }
    }
  }
};

export const listarEstudiantes = async (req, res) => {
  try {
    const estudiantes = await prisma.estudiante.findMany({
      include: { carrera: true, facultad: true },
    });
    res.status(200).json({ estudiantes });
  } catch (error) {
    res.status(501).json({ error: error.message });
  }
};

export const actualizarEstudiante = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      idEstudiante,
      carne,
      nombre,
      apellido,
      correo,
      telefono,
      idCarrera,
      idFacultad,
    } = req.body;
    const estudianteActualizado = await prisma.estudiante.update({
      where: { idEstudiante: Number(id) },
      data: {
        idEstudiante,
        carne,
        nombre,
        apellido,
        correo,
        telefono,
        idCarrera,
        idFacultad,
      },
    });
    res.status(200).json({ estudiate: estudianteActualizado });
  } catch (error) {
    res.status(501).json({ error: error.message });
  }
};

export const eliminarEstudiante = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.estudiante.delete({
      where: { idEstudiante: Number(id) },
    });
    res.status(200).json({ mensaje: "Estudiante eliminado" });
  } catch (error) {
    res.status(501).json({ error: error.message });
  }
};

export const obtenerFacultades = async (req, res) => {
  try {
    const facultades = await prisma.facultad.findMany();
    return res.status(200).json({ facultades });
  } catch (error) {
    console.error(error);
  }
};

export const obtenerCarreras = async (req, res) => {
  try {
    const carreras = await prisma.carrera.findMany();
    return res.status(200).json({ carreras });
  } catch (error) {
    console.error(error);
  }
};
