import { UserManager } from "../manager/userManager.js";

const userManager = new UserManager();

export const crearUsuario = async (req, res) => {
  try {
    const nuevoUsuario = await userManager.crearUsuario(req.body);
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};