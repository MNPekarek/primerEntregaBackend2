import { Router } from "express";
import passport from "passport";
import { procesarCompra } from "../controllers/compra.controller.js";
import { soloUsuario } from "../middleware/rol.middleware.js";

const router = Router();

router.post("/:cid", passport.authenticate("current", { session: false }), soloUsuario, procesarCompra);

router.get("/:cid", passport.authenticate("current", { session: false }), soloUsuario, procesarCompra);

export default router;