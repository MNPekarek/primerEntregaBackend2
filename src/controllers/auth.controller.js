import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { usuariosModelo } from "../models/user.model.js";

export const registrarUsuario = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password } = req.body;
  if (!first_name || !last_name || !email || !age || !password)
    return res.status(400).send({ error: "Faltan datos" });

  const existe = await usuariosModelo.findOne({ email });
  if (existe) return res.status(400).send({ error: "Usuario ya existe" });

  const usuario = await usuariosModelo.create({
    first_name,
    last_name,
    email,
    age,
    password: bcrypt.hashSync(password, 10)
  });

  res.status(201).json({ usuarioCreado: usuario });
  } catch (error) {
    console.error("Error en el registro:", error.message);
    res.status(500).send({ error: "Error al interno al registrarse" })
  }  
};

export const loginExitoso = (req, res) => {
    if (!req.user) {
      return res.status(400).json({ error: "Usuario no encontrado" })
    }
    const usuario = req.user;
    delete usuario.password;
    const token = jwt.sign(usuario, process.env.SECRET, { expiresIn: "1H" });
    res.cookie("cookieToken", token, { httpOnly: true } );
    res.status(200).json({ usuarioLogueado: usuario });
};

export const logout = (req, res) => {
    res.clearCookie("cookieToken");
    res.status(200).json({ mensaje: "Logout exitoso" });
};

export const errorLogin = (req, res) => {
    res.status(400).json({ error: "Error al autenticar" });
};
