export const soloAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Acceso restringido: solo administradores" });
  }
  next();
};

export const soloUsuario = (req, res, next) => {
  if (req.user.role !== "user") {
    return res.status(403).json({ error: "Acceso restringido: solo usuarios" });
  }
  next();
};

export const validarRol = (rolesPermitidos = []) => {
  return (req, res, next) => {
    if (!rolesPermitidos.includes(req.user.role)) {
      return res.status(403).json({ error: "Acceso denegado por rol" });
    }
    next();
  };
};