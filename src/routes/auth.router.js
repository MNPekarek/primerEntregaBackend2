import { Router } from "express";
import passport from "passport";
import { registrarUsuario, loginExitoso, logout, errorLogin } from "../controllers/auth.controller.js";

const router = Router();

router.post("/registro", registrarUsuario);
router.post("/login", passport.authenticate("login", { session: false, failureRedirect: "/auth/error" }), loginExitoso);
router.get("/logout", logout);
router.get("/error", errorLogin);

export default router;