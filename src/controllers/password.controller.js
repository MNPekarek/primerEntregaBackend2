import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { usuarioService } from "../services/UsuarioService.js";
import { enviarEmailRecuperacion } from "../utils/mailer.js";

export const solicitarRecuperacion = async (req, res) => {
  const { email } = req.body;
  const usuario = await usuarioService.dao.obtenerPorEmail(email);
  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

  const token = jwt.sign({ email }, process.env.SECRET, { expiresIn: "1h" });

  const link = `http://localhost:3000/reset-password?token=${token}`;
  await enviarEmailRecuperacion(email, link);
  res.status(200).json({ mensaje: "Correo de recuperación enviado" });
};

export const restablecerPassword = async (req, res) => {
  const token = req.query.token;
  const { password: nuevaPassword } = req.body;
  
  if (!token || !nuevaPassword) {
  return res.status(400).json({ error: "Faltan campos obligatorios" });
}

  try {
    const { email } = jwt.verify(token, process.env.SECRET);
    const usuario = await usuarioService.dao.obtenerPorEmail(email);

    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

    const mismaPassword = bcrypt.compareSync(nuevaPassword, usuario.password);
    if (mismaPassword) return res.status(400).json({ error: "La nueva contraseña no puede ser igual a la anterior" });

    const hash = bcrypt.hashSync(nuevaPassword, 10);
    await usuarioService.dao.actualizar(usuario._id, { password: hash });

    res.status(200).json({ mensaje: "Contraseña actualizada correctamente" });
  } catch (error) {
    res.status(400).json({ error: "Token inválido o expirado" });
  }
};