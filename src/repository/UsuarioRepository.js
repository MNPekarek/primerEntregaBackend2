import bcrypt from "bcrypt";

export class UsuarioRepository {
  constructor(dao) {
    this.dao = dao;
  }

  async registrar(data) {
    const existe = await this.dao.obtenerPorEmail(data.email);
    if (existe) throw new Error("Usuario ya existe");

    data.password = bcrypt.hashSync(data.password, 10);
    return await this.dao.crear(data);
  }

  async login(email, password) {
    const usuario = await this.dao.obtenerPorEmail(email);
    if (!usuario) throw new Error("Usuario no encontrado");

    const valido = bcrypt.compareSync(password, usuario.password);
    if (!valido) throw new Error("Credenciales inválidas");

    return usuario;
  }

  async listarUsuarios() {
    return await this.dao.listar();
  }

  async obtenerPerfil(id) {
    const usuario = await this.dao.obtenerPorId(id);
    if (!usuario) throw new Error("Usuario no encontrado");
    return usuario;
  }
}