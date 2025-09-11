import { UserDTO } from "../DTO/userDTO.js";

export const obtenerPerfil = (req, res) => {
    const dto = new UserDTO(req.user);
    console.log(`Perfil accedido: ${dto.email}`);
    res.status(200).json({
        mensaje: `Perfil de ${dto.nombre}`,
        datosUsuario: dto
    });
};