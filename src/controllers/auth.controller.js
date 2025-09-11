import jwt from "jsonwebtoken";
import { usuarioService } from "../services/UsuarioService.js";
import { UserDTO } from "../DTO/UserDTO.js";
import { carritoService } from "../services/CarritoService.js";


export const registrarUsuario = async (req, res) => {
  try {
    const usuario = await usuarioService.registrar(req.body);
    res.status(201).json({ usuarioCreado: new UserDTO(usuario) });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const loginExitoso = async (req, res) => {
  try {
    const usuario = req.user;
    const token = jwt.sign(usuario, process.env.SECRET, { expiresIn: "1h" });
    res.cookie("cookieToken", token, { httpOnly: true });

    const carrito = await carritoService.obtenerOCrearPorUsuario(usuario._id);

    res.status(200).json({
      usuarioLogueado: new UserDTO(usuario),
      carritoId: carrito._id
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


export const logout = (req, res) => {
  res.clearCookie("cookieToken");
  res.status(200).json({ mensaje: "Sesión cerrada correctamente" });
};
