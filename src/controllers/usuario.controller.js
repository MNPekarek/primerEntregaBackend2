export const obtenerPerfil = (req, res) => {
    res.status(200).json({
        mensaje: `Perfil de ${req.user.first_name}`,
        datosUsuario: req.user
    });
};