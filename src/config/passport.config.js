import passport from "passport";
import passportJwt from "passport-jwt";
import local from "passport-local";
import bcrypt from "bcrypt";
import { usuariosModelo } from "../models/user.model.js";

const buscarToken = (req) => {
  let token = null;

  if (req.cookies.cookieToken) token = req.cookies.cookieToken;

  return token;
};

export const iniciarPassport = () => {
  // paso 1
  passport.use(
    "current",
    new passportJwt.Strategy(
      {
        secretOrKey: process.env.SECRET,
        jwtFromRequest: passportJwt.ExtractJwt.fromExtractors([buscarToken]),
      },
      async (contenidoToken, done) => {
        try {
          // return done(null, false)   // fallo en la validacion
          return done(null, contenidoToken); // todo OK
        } catch (error) {
          return done(error); // error
        }
      }
    )
  );

  passport.use(
    "login",
    new local.Strategy(
      {
        usernameField: "email",
      },
      async (username, password, done) => {
        try {
          console.log("passport...!!!");
          let usuario = await usuariosModelo.findOne({ email: username }).lean();
          
          if (!usuario) return done(null, false); // fallo en la validacion

          if (!bcrypt.compareSync(password, usuario.password)) {
            // return res.status(400).send({ error: `Error credenciales` })
            return done(null, false);
          }

          return done(null, usuario);
        } catch (error) {
          return done(error);
        }
      }
    )
  );
};

// import passport from 'passport';

// router.post('/login', passport.authenticate('login', {
//   failureRedirect: '/error-login',
//   successRedirect: '/perfil'
// }));

// router.get('/perfil', passport.authenticate('current', { session: false }), (req, res) => {
//   res.send(`Hola ${req.user.email}`);
// });