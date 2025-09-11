import { Router } from "express";
import passport from "passport";
import { obtenerPerfil } from "../controllers/usuario.controller.js";

const router = Router();

router.get(
    "/current",
    passport.authenticate("current", { session: false, failureRedirect: "/api/auth/error" }),
    obtenerPerfil
);

export default router;
