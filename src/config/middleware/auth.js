import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  const token = req.cookies.cookieToken;
  if (!token) {
    req.user = null; // 👈 no bloquea, solo indica que no hay sesión
    return next();
  }

  try {
    const usuario = jwt.verify(token, process.env.SECRET);
    req.user = usuario;
  } catch (error) {
    req.user = null; // 👈 token inválido, pero no bloquea
  }

  next();
};

export const authStrict = (req, res, next) => {
  const token = req.cookies.cookieToken;
  if (!token) return res.status(401).json({ error: "No hay token" });

  try {
    req.user = jwt.verify(token, process.env.SECRET);
    next();
  } catch (error) {
    return res.status(401).json({ error: "Token inválido" });
  }
};

export const requireAuth = (req, res, next) => {
  if (!req.user) return res.redirect("/login");
  next();
};


// export const auth = (req, res, next) => {
//     if (!req.cookies.cookieToken) {
//         res.setHeader('Content-Type','application/json');
//         return res.status(401).json({ error: `No hay token` });
//     }

//     let token = req.cookies.cookieToken;

//     try {
//         let usuario = jwt.verify(token, process.env.SECRET);
//         req.user = usuario
//     } catch (error) {
//         res.setHeader('Content-Type','application/json');
//         return res.status(401).json({error:`Error: ${error.message}`})
//     }

//     next()
// }; 