export class UserDTO {
  constructor(usuario) {
    this.id = usuario._id;
    this.nombre = `${usuario.first_name} ${usuario.last_name}`;
    this.email = usuario.email;
    this.rol = usuario.role;
  }
}