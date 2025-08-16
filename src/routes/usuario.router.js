import { Router } from "express";
import passport from "passport";
import { obtenerPerfil } from "../controllers/usuario.controller.js";

const router = Router();

router.get("/perfil", passport.authenticate("current", { session: false, failureRedirect: "/auth/error" }), obtenerPerfil);

export default router;