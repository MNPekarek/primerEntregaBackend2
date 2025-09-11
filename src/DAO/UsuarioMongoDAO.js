import { usuariosModelo } from "./models/user.model.js";

export class UsuarioMongoDAO {
  async crear(data) {
    return await usuariosModelo.create(data);
  }

  async obtenerPorEmail(email) {
    return await usuariosModelo.findOne({ email });
  }

  async obtenerPorId(id) {
    return await usuariosModelo.findById(id);
  }

  async listar() {
    return await usuariosModelo.find();
  }

  async actualizar(id, data) {
    return await usuariosModelo.findByIdAndUpdate(id, data, { new: true });
  }
}