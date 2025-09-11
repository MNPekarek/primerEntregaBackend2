import { Router } from "express";
import { solicitarRecuperacion, restablecerPassword } from "../controllers/password.controller.js";

const router = Router();

router.post("/recuperar", solicitarRecuperacion);
router.post("/reset-password", restablecerPassword);

export default router;