import { usuarioService } from "../services/UsuarioService.js";

export const crearUsuario = async (req, res) => {
  try {
    const nuevoUsuario = await usuarioService.registrar(req.body);
    res.status(201).json({ status: "success", payload: nuevoUsuario });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};