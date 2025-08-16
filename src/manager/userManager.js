import bcrypt from "bcrypt";
import { usuariosModelo } from "../models/user.model.js";

export class UserManager {
    async crearUsuario(data) {
        return await usuariosModelo.create(data);
    }

    async obtenerUsuarioPorEmail(email) {
        return await usuariosModelo.findOne({ email });
    }

    async listarUsuarios() {
        return await usuariosModelo.find()
    }
}